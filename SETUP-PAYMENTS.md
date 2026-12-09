# INDRUM — Online shop setup

## 1. Run locally
```bash
npm install -g netlify-cli
cp .env.example .env        # fill in Razorpay TEST keys (rzp_test_...)
netlify dev                 # http://localhost:8888
```
Test payment: UPI `success@razorpay` (or `failure@razorpay` to test failures).
Webhooks can't reach your laptop, so test emails and the Sheet on a deployed site (step 5).

## 2. Deploy to Netlify (Git, not drag-and-drop)
1. Create a private GitHub repo and push this folder (`.env` is git-ignored).
2. Netlify → Add new site → Import from Git → pick the repo. Build command: empty. Publish directory: `.`
3. Site configuration → Environment variables → add everything from `.env.example`.
4. Re-deploy after adding variables.

## 3. Razorpay
1. Dashboard → API Keys → generate keys → `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`.
2. Settings → Payment Capture → **Automatic**.
3. Settings → Webhooks → Add:
   - URL: `https://YOUR-SITE/.netlify/functions/razorpay-webhook`
   - Secret: a long random string → also set as `RAZORPAY_WEBHOOK_SECRET`
   - Event: **order.paid** only
4. Do this once in Test mode and again in Live mode (keys and webhooks are separate).

## 4. Order emails (Resend, free tier)
1. Sign up at resend.com → Domains → add `indrum.co.in` → add the DNS records it shows.
2. API Keys → create → `RESEND_API_KEY`.
3. `ORDER_EMAIL_FROM=INDRUM Foods <orders@indrum.co.in>`, `ORDER_EMAIL_TO=info@indrum.co.in`.
   You get an alert per order; customers who gave an email get a confirmation (`SEND_CUSTOMER_EMAIL=false` to turn off).

## 5. Google Sheet order log
Open `google-sheets-orders.gs` and follow the 5 steps at the top. Then set `SHEET_WEBHOOK_URL` and `SHEET_WEBHOOK_TOKEN`.
Each paid order becomes a row; update the **Status** column (New → Packed → Shipped → Delivered) and add tracking numbers.
Razorpay retries are de-duplicated by payment ID.

## 6. Delivery rules — `netlify/config/delivery.json`
| Field | Meaning |
|---|---|
| `defaultFeeInr` | Delivery fee when no zone matches |
| `freeDeliveryAboveInr` | Free delivery at/above this amount (after discount). 0 = off |
| `serviceable` | `"all"` = deliver anywhere; `"list"` = only PINs starting with `allowedPinPrefixes` |
| `allowedPinPrefixes` | e.g. `["110","122","201"]` (used when serviceable is "list") |
| `blockedPins` | Exact PINs you never deliver to |
| `zones` | Different fee per area, first match wins, e.g. NCR ₹0 |

## 7. Coupons — `netlify/config/coupons.json`
`type`: `percent` (uses `maxDiscountInr` cap), `flat`, or `free_delivery`. Set `active: true`, optional `expires` (YYYY-MM-DD, IST) and `minOrderInr`.
Codes are kept server-side, not visible on the site. Note: per-customer usage limits are not enforced.

## 8. Analytics — `data/brand.json`
`"analytics": {"ga4MeasurementId": "G-XXXXXXX", "plausibleDomain": ""}`. Tracks page views, add_to_cart, begin_checkout and purchase (with revenue).

## Go-live checklist
- [ ] Real prices + `in_stock` in prices.csv
- [ ] Concrete refund/cancellation and shipping policy text (Razorpay KYC checks these)
- [ ] Live keys + live webhook in Netlify env vars
- [ ] One real ₹1–₹10 test order end-to-end, then refund it from the Dashboard
