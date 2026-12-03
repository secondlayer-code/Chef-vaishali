// Writes .env.local for testing on this computer. The password is random and stays in that file.
import fs from 'node:fs'; import { randomBytes } from 'node:crypto';
if (fs.existsSync('.env.local')) { console.log('.env.local already exists, left as is'); process.exit(); }
const r = (n) => randomBytes(n).toString('hex');
fs.writeFileSync('.env.local', `NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=local_public_${r(8)}
SUPABASE_SECRET_KEY=local_secret_${r(16)}
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=local
RESEND_API_URL=http://localhost:54321/fake-resend
EMAIL_FROM=test@localhost
OWNER_EMAIL=owner@localhost
LOCAL_ADMIN_EMAIL=owner@street.test
LOCAL_ADMIN_PASSWORD=${r(8)}
`);
console.log('Wrote .env.local. Your test login is inside it.');
