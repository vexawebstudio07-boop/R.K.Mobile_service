// RK.Mobile service — Free Google Sheets Live Status Sync (doPost + doGet)
// Sheet Row 1 Headers: Job_ID | Name | Phone | Device | Status | Note | UpdatedAt
// Deploy as Web App -> Execute as: Me -> Who has access: Anyone

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var d = JSON.parse(e.postData.contents);
  var rows = sheet.getDataRange().getValues();
  var cleanId = String(d.id || "").trim().toLowerCase();

  // Update existing Job ID row if found; otherwise append new row
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0] || "").trim().toLowerCase() === cleanId) {
      sheet.getRange(i + 1, 1, 1, 7).setValues([[
        d.id, d.name, d.phone, d.device, d.status, d.note || "", d.updatedAt || new Date().toLocaleString("en-IN")
      ]]);
      return ContentService.createTextOutput(JSON.stringify({ ok: true, updated: true }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  sheet.appendRow([d.id, d.name, d.phone, d.device, d.status, d.note || "", d.updatedAt || new Date().toLocaleString("en-IN")]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true, created: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var q = String((e && e.parameter && e.parameter.q) || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!q) {
    return ContentService.createTextOutput(JSON.stringify({ found: false }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var rows = sheet.getDataRange().getValues();
  for (var i = rows.length - 1; i >= 1; i--) {
    var idClean = String(rows[i][0] || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    var phoneClean = String(rows[i][2] || "").replace(/[^0-9]/g, "");
    if (idClean === q || (q.length >= 6 && phoneClean.slice(-10) === q.slice(-10))) {
      return ContentService.createTextOutput(JSON.stringify({
        found: true,
        record: {
          id: String(rows[i][0] || ""),
          name: String(rows[i][1] || ""),
          phone: String(rows[i][2] || ""),
          device: String(rows[i][3] || ""),
          status: String(rows[i][4] || ""),
          note: String(rows[i][5] || ""),
          updatedAt: String(rows[i][6] || "")
        }
      })).setMimeType(ContentService.MimeType.JSON);
    }
  }
  return ContentService.createTextOutput(JSON.stringify({ found: false }))
    .setMimeType(ContentService.MimeType.JSON);
}
