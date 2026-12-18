// Module ID: 21349
// Function ID: 21350
// Name: pendingRequestTimestamp
// Dependencies: [1114, 3328, 8511, 2]
// Exports: formatPendingRequestSentText

// Module 21349 (pendingRequestTimestamp)
import intl3 from "intl" /* 1114 */;
import _modDef3328 from "module_3328" /* 3328 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8511 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3328.M4NOO3), minutes: _modDef3328["9nem85"], hours: _modDef3328.sJjWRY, yesterday: intl2.string(_modDef3328["7SxW32"]), days: _modDef3328.tVHevX, date: _modDef3328.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
