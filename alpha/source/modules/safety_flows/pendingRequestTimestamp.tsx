// Module ID: 21303
// Function ID: 21304
// Name: pendingRequestTimestamp
// Dependencies: [1114, 3320, 8496, 2]
// Exports: formatPendingRequestSentText

// Module 21303 (pendingRequestTimestamp)
import intl3 from "intl" /* 1114 */;
import _modDef3320 from "module_3320" /* 3320 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8496 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3320.M4NOO3), minutes: _modDef3320["9nem85"], hours: _modDef3320.sJjWRY, yesterday: intl2.string(_modDef3320["7SxW32"]), days: _modDef3320.tVHevX, date: _modDef3320.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
