// Module ID: 20879
// Function ID: 20880
// Name: pendingRequestTimestamp
// Dependencies: [1113, 3238, 8341, 2]
// Exports: formatPendingRequestSentText

// Module 20879 (pendingRequestTimestamp)
import intl3 from "intl" /* 1113 */;
import _modDef3238 from "module_3238" /* 3238 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8341 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3238.M4NOO3), minutes: _modDef3238["9nem85"], hours: _modDef3238.sJjWRY, yesterday: intl2.string(_modDef3238["7SxW32"]), days: _modDef3238.tVHevX, date: _modDef3238.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
