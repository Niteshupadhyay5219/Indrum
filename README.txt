INDRUM FOODS WEBSITE — START HERE

Complete static website. No build step or paid framework required.

PREVIEW
Windows: install Python if needed, then double-click START-PREVIEW.bat and open http://localhost:8000.
Mac/Linux: run python3 -m http.server 8000 in this folder.
Do not double-click index.html: the catalogue and CSV load over HTTP.

DEPLOY
Extract this ZIP. Upload the entire folder containing index.html to your static host (Netlify manual deployment or Cloudflare Pages Direct Upload). No build command. Publish the folder itself. Keep assets and data folders together. Your existing domain is not modified by this ZIP.

UPDATE PRICES — NO CODE EDITS
1. Open price-editor.html in your browser (it also works by double-clicking).
2. Load the current prices.csv using its file selector.
3. Enter selling prices, optional MRP, and availability.
4. Download prices.csv and replace the old prices.csv in this folder.
5. Upload/redeploy the website folder, or replace prices.csv directly if your host supports individual file uploads.
6. Refresh the live website. Rates are fetched without browser caching on each page load.
Alternatively edit prices.csv in Excel and save as CSV UTF-8. Keep headers and product IDs unchanged. Do not include currency signs or thousands separators. Blank price means Enquire for price; zero is rejected. MRP must not be below selling price.
Changing your local CSV does NOT update a hosted site until uploaded.

CONFIGURATION
prices.csv: all five 250 g rates and availability.
data/products.json: descriptions, original-label nutrition, front/back assets.
data/brand.json: announcement and business data. Header/footer fixed contact links also appear in HTML.
data/gifts.json: gift presentation names and images.
assets/: transparent WebP pouch files and exact owner-supplied new logo.
assets/labels/: original PDF back-label renders for readable source information.

INCLUDED
19 storefront pages plus standalone price editor; five product galleries; search/category/availability filters; price and name sorting; local enquiry basket; WhatsApp message preparation; gift and wholesale forms; information pages; sitemap; redirects for old hash routes; mobile navigation; reduced-motion support.
The original live-site splash CSS, 2100 ms timing, skip control and session repeat behaviour are retained. Only its logo asset is replaced with the newly supplied logo. Original intro text remains unchanged per brief.

BEFORE LAUNCH
- Enter actual rates. None were invented.
- Confirm C-45 communication address versus C-42 printed label address. Both are currently represented according to their respective supplied sources.
- Review original label artwork and generated mockup fine print. The pistachio generated back image has a carbohydrate typography error; the HTML nutrition table correctly uses 27.2 g from the PDF. Original label links are included. Generated mockups are not print masters.
- Gift photos are from your current live site and may show historical branding printed on physical packaging. Site header, footer, intro and story use the new logo.
- Confirm gift availability and final collection names; neutral presentation numbers avoid inventing contents.
- Review information/policy copy against your actual operations before launch. No delivery dates, return windows or payment promises were invented.
- Instagram uses the owner-supplied indrum.foods handle; account ownership was not authenticated.
- Browser basket storage is not authoritative inventory.

VERIFICATION
JavaScript syntax checked; search including Kishmish, category filtering, front/back gallery, basket quantities and prepared WhatsApp links tested. Gift form prepared a valid message without sending it. Desktop and 360/390/430 px mobile frames visually checked, with no horizontal overflow. Test CSV rates updated a two-pack subtotal correctly. CSV validation rejects zero, malformed rates, duplicate/missing products, invalid weights and selling prices above MRP. Test prices are not included.


ONLINE SHOP — PAYMENTS, ORDERS, COUPONS, DELIVERY
See SETUP-PAYMENTS.md for the full step-by-step guide.
- Pay button appears only when EVERY bag item has a price AND "in_stock" in prices.csv.
- Coupons: netlify/config/coupons.json (set "active": true to enable). Redeploy after editing.
- Delivery fees & PIN codes: netlify/config/delivery.json. Redeploy after editing.
- Analytics: data/brand.json → "analytics" (GA4 ID like G-XXXX, or Plausible domain).
- Orders: Razorpay Dashboard + Google Sheet (google-sheets-orders.gs) + email alerts.
- Netlify drag-and-drop does NOT deploy functions. Use GitHub deploys or `netlify deploy --prod`.
- Local with payments: npm i -g netlify-cli ; copy .env.example to .env ; netlify dev ; http://localhost:8888
