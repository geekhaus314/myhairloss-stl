# Decisions

## 2026-12-24 — Admin made easy for Brian (tech-light access)
**What:** Extended admin session from 24 hours to 90 days in `lib/security.js`. Improved `/admin` login UI: larger fields, Show/Hide password toggle, explicit "stays signed in ~3 months" copy, bookmark + Add to Home Screen instructions, and confirm dialog before Sign Out so he does not log out by accident.
**Why:** Brian is not technical and struggled to find the page or remember/re-enter the password daily.
**Watch:** `ADMIN_PASSWORD` still lives only in Cloudflare Pages env. Set a simple memorable value (e.g. something he chooses) and text it to him once; after one successful login he should not need it for months. Deploy required for these code changes to go live.

## 2026-12-23 — Studio relocated to St. Louis Galleria
**What:** Replaced Bridgeton address (11726 St Charles Rock Rd, Suite F, Bridgeton, MO 63044) with 1194 St Louis Galleria St, Suite 39, St. Louis, MO 63117 across footer, contact, booking, homepage, booking emails, LocalBusiness JSON-LD, geo meta tags, and FAQ copy. Coordinates updated to ~38.6350, -90.3473 (Saint Louis Galleria).
**Why:** Client moved into a private suite at Salons by JC inside the Saint Louis Galleria (Richmond Heights).
**Watch:** Google Business Profile, social listings, and the home-salon licensing PDF still need the new address outside this repo.

## 2026-11-03 — Business phone changed to (878) ADD-HAIR
**What:** Replaced the old (314) 583-IVIE / 314-583-4843 number everywhere: nav, footer, homepage, contact, booking, shop CTA, SEO/JSON-LD schema, and booking confirmation email.
**Why:** New number is 878-233-4247, which spells ADD (233) HAIR (4247). Kept digits in `tel:`, schema, placeholders and email for correctness; used the vanity form in visible copy.
**Watch:** Phone still appears in the licensing PDF and possibly off-site listings (Google Business, social). Those are outside this repo and still need updating.

## 2026-11-03 — Public salon address added in Bridgeton
**What:** Replaced the "Greater St. Louis Area / private studio" placeholder with 11726 St Charles Rock Rd, Suite F, Bridgeton, MO 63044 in the footer, contact, booking, homepage, booking email, and LocalBusiness JSON-LD.
**Why:** The salon address is now meant to be public; structured data and geo meta needed the real locality/postal code to match the listing. Coordinates were corrected to the geocoded address.
**Watch:** This reverses the earlier remove-address-for-privacy commit (c15fdc9). Phone/address are also still stale in Google Business and the licensing PDF.
