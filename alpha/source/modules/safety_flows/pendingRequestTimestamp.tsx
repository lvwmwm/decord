// Module ID: 21254
// Function ID: 21255
// Name: pendingRequestTimestamp
// Dependencies: [1114, 3317, 8486, 2]
// Exports: formatPendingRequestSentText

// Module 21254 (pendingRequestTimestamp)
import intl3 from "intl" /* 1114 */;
import _modDef3317 from "module_3317" /* 3317 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8486 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3317.M4NOO3), minutes: _modDef3317["9nem85"], hours: _modDef3317.sJjWRY, yesterday: intl2.string(_modDef3317["7SxW32"]), days: _modDef3317.tVHevX, date: _modDef3317.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
