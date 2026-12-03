# The Street Bakery website

A bakery menu and ordering website with a private owner dashboard.

## Try it on this computer
You need no accounts for this. Use two terminals.

1. `npm install`
2. `npm run local:env` (makes `.env.local` with a test login inside)
3. Terminal 1: `npm run local:backend`
4. Terminal 2: `npm run dev`
5. Open http://localhost:3000. The owner dashboard is at http://localhost:3000/admin

`npm run test:db` checks the database security rules.

## Put it online

### 1. Supabase (database, login, photos)
1. Make a project at supabase.com. Choose the Mumbai region.
2. Open **SQL Editor**. Paste and run `supabase/migrations/0001_schema.sql`, then `0002_seed.sql`, then `0003_gallery.sql`, then `0004_my_edits.sql`.
3. Open **Authentication > Users > Add user**. Add the owner's email and a strong password. Tick "Auto confirm".
4. Copy that user's ID. In SQL Editor, run: `insert into admin_users (user_id) values ('PASTE-ID-HERE');`
5. Open **Authentication > Sign In / Providers** and turn off new sign-ups.

### 2. Resend (email)
1. Make an account at resend.com and verify your web domain.
2. Create an API key.

### 3. GitHub
Make a private repository and put the project files in it. Never upload `.env.local`.

### 4. Netlify (hosting)
1. In Netlify, choose **Add new project > Import an existing project** and pick the repository. The build settings are already in `netlify.toml`.
2. Add every variable from `.env.example`, with your real values. Keep `HIDE_FROM_GOOGLE=true` while it is a sample.
3. Deploy. Put your final web address in `NEXT_PUBLIC_SITE_URL` and deploy again.

Using Vercel instead? Import the repository at vercel.com (it finds Next.js by itself) and add the same variables, but leave out `VISITOR_IP_HEADER`. Set `HIDE_FROM_GOOGLE=false` for the real site. Vercel's free plan is for personal, non-business sites.

Dragging the zip into Netlify Drop does not work, because this site has to be built first.

### 5. Before telling customers
- In Products, check every price, size, flavour and ingredient. The starting ones are samples.
- Pastry, brownie and macaron have no photo yet, so the menu lists them as words. Add photos in Products.
- In Settings, check the booked-till date, delivery charge, hours and WhatsApp number.
- Place one real order on your phone. Check that the email and the WhatsApp message arrive.

## How it is kept safe
- The secret key is used only on the server. The build fails if browser code tries to use it.
- Customers cannot read orders, enquiries or hidden reviews. Postgres row level security blocks it.
- Order prices come from the database, so nobody can change a price in their browser.
- Reference photos are private. The owner's links to them stop working after one hour.
- Forms limit how often one visitor can send them.

## Where things are
| Folder | What is in it |
|---|---|
| `app/(shop)` | Public pages |
| `app/admin` | Owner dashboard |
| `app/actions.ts` | Saves orders, enquiries and reviews |
| `public/photos`, `public/videos` | The bakery's own photos and videos |
| `lib` | Database, email, WhatsApp and form rules |
| `supabase/migrations` | Database tables and security rules |
| `scripts` | Local testing only |
| `DESIGN.md` | Colours, fonts and layout rules |
