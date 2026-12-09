/**
 * INDRUM Foods — order log in Google Sheets.
 * Setup (5 minutes):
 *  1. Create a new Google Sheet. Menu: Extensions > Apps Script.
 *  2. Delete the sample code, paste this whole file, click Save.
 *  3. Change TOKEN below to a long random password (same value as SHEET_WEBHOOK_TOKEN on Netlify).
 *  4. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Deploy.
 *  5. Copy the Web app URL into Netlify as SHEET_WEBHOOK_URL.
 * The "Status" column is yours: type New / Packed / Shipped / Delivered as you go.
 * This file is NOT part of the website; it is safe to delete it from the site folder after setup.
 */
const TOKEN = 'CHANGE-ME-to-a-long-random-password';
const HEADERS = ['Paid at', 'Status', 'Payment ID', 'Order ID', 'Name', 'Phone', 'Email', 'Address', 'City', 'State', 'PIN',
  'Items', 'Subtotal ₹', 'Discount ₹', 'Coupon', 'Delivery ₹', 'Total paid ₹', 'Method', 'Tracking / notes'];

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.token !== TOKEN) return out({ result: 'error', error: 'unauthorized' });
    const o = body.order;
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName('Orders') || ss.insertSheet('Orders');
    if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold') }
    if (sh.getLastRow() > 1) {
      const ids = sh.getRange(2, 3, sh.getLastRow() - 1, 1).getValues().flat();
      if (ids.indexOf(o.paymentId) !== -1) return out({ result: 'duplicate' });
    }
    sh.appendRow([o.paidAt, 'New', o.paymentId, o.orderId, o.name, "'" + o.phone, o.email, o.address, o.city, o.state, "'" + o.pin,
      o.items, Number(o.subtotal), Number(o.discount), o.coupon, Number(o.delivery), Number(o.amount), o.method, '']);
    return out({ result: 'saved' });
  } catch (err) { return out({ result: 'error', error: String(err) }) }
  finally { lock.releaseLock() }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON) }
