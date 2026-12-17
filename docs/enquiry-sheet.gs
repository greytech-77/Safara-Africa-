/**
 * ENQUIRY SHEET for the Safara website.
 * Every form on the site adds one row, so no enquiry lives only in an inbox.
 *
 * SET UP (about 10 minutes)
 *  1. Create a Google Sheet. Extensions > Apps Script. Delete what is there and paste this whole file.
 *  2. Change SECRET below to a long random phrase.
 *  3. Run `setup` once (the menu next to Debug) and allow access. It makes the headings and the Status list.
 *  4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the web app URL.
 *  5. In the website's environment settings:
 *       LEADS_WEBHOOK_URL=<that URL>
 *       LEADS_WEBHOOK_SECRET=<the same phrase as SECRET>
 *  6. Send a test enquiry from /contact and check that a row appears.
 *  7. Optional: Triggers (clock icon) > Add trigger > dailyReminder, time-driven, every day at 8am.
 */
const SECRET = "CHANGE-ME";
const SHEET = "Enquiries";
const HEAD = ["Received", "Reference", "Status", "Next step due", "Owner", "Name", "Email", "Phone", "Form", "Trip / destination", "When", "Travellers", "Budget", "Quote (USD)", "Lost because", "Notes", "Everything they sent"];
const STATUS = ["New", "Contacted", "Quoted", "Follow-up", "Won", "Lost", "Newsletter only"];

function setup() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight("bold");
  sh.setFrozenRows(1);
  sh.getRange("C2:C").setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUS, true).build());
}

function doPost(e) {
  const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const d = JSON.parse(e.postData.contents);
  if (SECRET === "CHANGE-ME" || d.secret !== SECRET) return out({ ok: false, error: "Wrong secret" }); // the website then reports a failure
  const x = d.details || {};
  const got = new Date(d.receivedAt);
  const news = d.source === "newsletter";
  // text starting with = + - @ would run as a formula, so it is stored as plain text
  const safe = (v) => (typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v);
  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try {
    SpreadsheetApp.getActive().getSheetByName(SHEET).appendRow([
      got, d.ref, news ? "Newsletter only" : "New", news ? "" : nextWorkingDay(got), "", d.name, d.email, x["Phone / WhatsApp"] || "", d.source,
      x["Journey"] || x["Trip"] || x["Destination"] || "", x["Start date"] || x["When"] || "",
      x["Travellers"] || [x["Adults"] && x["Adults"] + " adults", x["Children"] && x["Children"] + " children"].filter(Boolean).join(", "),
      x["Budget per person (excl. flights)"] || "", "", "", "",
      Object.keys(x).map((k) => k + ": " + x[k]).join("\n"),
    ].map(safe));
  } finally {
    lock.releaseLock();
  }
  return out({ ok: true });
}

function nextWorkingDay(d) {
  const n = new Date(d);
  do n.setDate(n.getDate() + 1); while (n.getDay() === 0 || n.getDay() === 6);
  return n;
}

// One email each morning listing open enquiries whose next step is due.
function dailyReminder() {
  const rows = SpreadsheetApp.getActive().getSheetByName(SHEET).getDataRange().getValues().slice(1);
  const due = rows.filter((r) => ["New", "Contacted", "Quoted", "Follow-up"].indexOf(r[2]) >= 0 && r[3] && new Date(r[3]) <= new Date());
  if (!due.length) return;
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), due.length + " safari enquiries need a reply today", due.map((r) => r[1] + "  " + r[2] + "  " + r[5] + "  " + r[9]).join("\n"));
}
