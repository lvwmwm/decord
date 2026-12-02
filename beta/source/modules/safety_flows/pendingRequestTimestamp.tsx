// Module ID: 20495
// Function ID: 20496
// Name: pendingRequestTimestamp
// Dependencies: [1112, 3195, 8277, 2]
// Exports: formatPendingRequestSentText

// Module 20495 (pendingRequestTimestamp)
import intl3 from "intl" /* 1112 */;
import _modDef3195 from "module_3195" /* 3195 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8277 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3195.M4NOO3), minutes: _modDef3195["9nem85"], hours: _modDef3195.sJjWRY, yesterday: intl2.string(_modDef3195["7SxW32"]), days: _modDef3195.tVHevX, date: _modDef3195.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
