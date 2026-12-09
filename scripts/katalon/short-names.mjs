// Short file/folder names for the converted Katalon specs and their frozen copies (2026-12-09).
// The Katalon names made paths up to 206 characters: checkouts and zip downloads failed on Windows (260 limit).
// Used by scripts/katalon/convert.mjs (tests/katalon) and scripts/shorten-paths.mjs (original-scripts + manifest).
// Add a rule here when a new Katalon test case makes a path longer than ~120 characters (npm run paths:check).
export const SHORT_NAMES = [
  ['Direct LOA Script (PK7) - QT', 'Direct LOA (PK7)'],
  ['2. Schedule_and _As And When - Open', '2. Periodic'],
  ['1. One-Off - Open', '1. One-Off'],
  ['As And When and Schedule', 'Periodic'],
  ['Direct LOA Agreement_Periodic (As And When or Schedule)', 'DLOA Periodic'],
  ['Direct LOA Agreement_Periodic (As And When_Schedule)', 'DLOA Periodic'],
  ['Open Direct LOA One-Off', 'Open DLOA One-Off'],
  ['Direct LOA One-Off', 'DLOA One-Off'],
  ['Product Plus Services', 'Product+Services'],
  ['Product Plus Service', 'Product+Service'],
  ['Acknowledge Delivery Order - (Fulfilment Received Note)', 'Acknowledge DO (FRN)'],
  ['Acknowledge Delivery Order', 'Acknowledge DO'],
  ['Approve Fulfillment Received Note', 'Approve FRN'],
  ['Approve Fulfilment Received Note', 'Approve FRN'],
  ['Prepare Contract Request (CR)', 'Prepare CR'],
  ['DLOA Requestioner Add Simple Quotes', 'DLOA Requestioner Add SQ'],
];
export const shortPath = (rel) => rel.split('/').map((seg) => SHORT_NAMES.reduce((s, [a, b]) => s.split(a).join(b), seg)).join('/');
