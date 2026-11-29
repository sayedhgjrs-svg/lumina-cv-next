// Sheet tabs "CVs" and "Contacts" are created automatically. Deploy > Web app > Anyone.
function doPost(e) {
  var d = JSON.parse(e.postData.contents), ss = SpreadsheetApp.getActiveSpreadsheet();
  var now = new Date();
  if (d.type === "contact") {
    var s = ss.getSheetByName("Contacts") || ss.insertSheet("Contacts");
    if (!s.getLastRow()) s.appendRow(["Date","Name","Email","Message"]);
    s.appendRow([now, d.name, d.email, d.message]);
  } else {
    var c = ss.getSheetByName("CVs") || ss.insertSheet("CVs");
    if (!c.getLastRow()) c.appendRow(["Date","Name","Field","Status","Email"]);
    c.appendRow([now, d.name, d.field, d.status, d.email]);
  }
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
