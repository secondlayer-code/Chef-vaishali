// Runs the real migrations on Postgres and checks who can do what.
import { openDb, as } from './pg.mjs';
const db = await openDb();
let bad = 0;
const check = (n, ok, extra = '') => { if (!ok) bad++; console.log(ok ? 'PASS' : 'FAIL', n, ok ? '' : extra); };
const denied = async (n, p) => { try { const r = await p; check(n, r && r.affectedRows === 0 && r.rows.length === 0, 'was allowed'); } catch (e) { check(n, /permission denied|row-level security/.test(e.message), e.message); } };
const fails = async (n, p, re) => { try { await p; check(n, false, 'no error'); } catch (e) { check(n, re.test(e.message), e.message); } };

const admin = (await db.query("insert into auth.users(email) values('owner@test') returning id")).rows[0].id;
const stranger = (await db.query("insert into auth.users(email) values('other@test') returning id")).rows[0].id;
await db.query('insert into admin_users(user_id) values($1)', [admin]);
const prod = (await db.query("select * from products where slug='ivory-bloom-cake'")).rows[0];
const q = (role, uid, sql, args) => as(db, role, uid, (t) => t.query(sql, args));
const date = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
const order = (o = {}, item = {}) => JSON.stringify({ client_token: crypto.randomUUID(), customer_name: 'Test Person', phone: '9876543210', fulfilment: 'delivery', address: '12 Test Street, Patiala', needed_date: date(60), needed_time: '11:00', items: [{ product_id: prod.id, size: '1 kg', flavour: 'Vanilla', egg: 'eggless', quantity: 2, unit_price: 1, ...item }], ...o });
const place = (o, i, role = 'service_role') => q(role, null, 'select place_order($1::jsonb) r', [order(o, i)]).then((r) => r.rows[0].r);

const o = await place();
check('total uses database prices, not the browser price', o.total === 2200 * 2 + 100, JSON.stringify(o));
check('order has its items', o.items.length === 1);
const tok = crypto.randomUUID(); const a = await place({ client_token: tok }), b = await place({ client_token: tok });
check('double tap makes one order', a.id === b.id);
check('pickup has no delivery fee', (await place({ fulfilment: 'pickup', address: '' })).total === 4400);
await fails('rejects a fully booked date', place({ needed_date: date(0) }), /BAD_DATE/);
await fails('rejects a closed hour', place({ needed_time: '03:00' }), /BAD_TIME/);
await fails('rejects an unknown size', place({}, { size: '99 kg' }), /ITEM_CHANGED/);
await fails('rejects an unknown flavour', place({}, { flavour: 'Mud' }), /ITEM_CHANGED/);
await fails('rejects egg on an eggless cake', place({}, { egg: 'egg' }), /ITEM_CHANGED/);
await fails('rejects negative quantity', place({}, { quantity: -1 }), /check constraint/);
await fails('rejects delivery without address', place({ address: '' }), /check constraint/);
await db.query('update products set is_sold_out=true where id=$1', [prod.id]);
await fails('rejects sold-out items', place(), /ITEM_UNAVAILABLE/);
check('failed orders leave nothing behind', (await db.query('select count(*)::int n from orders')).rows[0].n === 3);
await db.query('update products set is_sold_out=false where id=$1', [prod.id]);

for (const [who, role, uid] of [['visitor', 'anon', null], ['logged-in non-owner', 'authenticated', stranger]]) {
  for (const t of ['orders', 'order_items', 'enquiries', 'rate_limits', 'admin_users']) await denied(`${who} cannot read ${t}`, q(role, uid, `select * from ${t}`));
  await denied(`${who} cannot call place_order`, q(role, uid, 'select place_order($1::jsonb)', [order()]));
  await denied(`${who} cannot edit products`, q(role, uid, 'update products set name=name returning id'));
  await denied(`${who} cannot add to gallery`, q(role, uid, "insert into gallery_items(title,occasion,src) values('Fake','wedding','/x.webp')"));
  await denied(`${who} cannot delete from gallery`, q(role, uid, 'delete from gallery_items returning id'));
  await denied(`${who} cannot edit settings`, q(role, uid, "update shop_settings set whatsapp_number='910000000000' returning id"));
  await denied(`${who} cannot add reviews directly`, q(role, uid, "insert into reviews(customer_name,rating,body,is_approved) values('Fake',5,'Great cake',true)"));
  await denied(`${who} cannot make themselves admin`, q(role, uid, 'insert into admin_users(user_id) values($1)', [stranger]));
  await denied(`${who} cannot upload product photos`, q(role, uid, "insert into storage.objects(bucket_id,name) values('product-images','x.jpg')"));
}
await db.query('update products set is_available=false where id=$1', [prod.id]);
check('visitor cannot see hidden products', (await q('anon', null, 'select id from products where id=$1', [prod.id])).rows.length === 0);
check('owner sees hidden products', (await q('authenticated', admin, 'select id from products where id=$1', [prod.id])).rows.length === 1);
const gi = (await q('authenticated', admin, 'update gallery_items set is_visible=false where sort_order=10 returning id')).rows; check('owner hides a gallery picture', gi.length === 1);
check('visitor cannot see hidden gallery pictures', (await q('anon', null, 'select id from gallery_items where id=$1', [gi[0].id])).rows.length === 0);
check('owner reads orders', (await q('authenticated', admin, 'select * from orders')).rows.length === 3);
check('owner changes order status', (await q('authenticated', admin, "update orders set status='confirmed' where id=$1 returning id", [o.id])).rows.length === 1);
await denied('owner cannot rewrite an order total', q('authenticated', admin, 'update orders set total=1'));
check('owner edits product', (await q('authenticated', admin, "update products set name='New' where id=$1 returning id", [prod.id])).rows.length === 1);
let ok = true; for (let i = 0; i < 6; i++) ok = (await q('service_role', null, "select hit_rate_limit('k',5,60) r")).rows[0].r;
check('rate limit blocks the 6th try', ok === false);
console.log(bad ? `${bad} FAILED` : 'ALL PASSED'); process.exit(bad ? 1 : 0);
