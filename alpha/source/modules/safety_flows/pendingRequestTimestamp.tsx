// Module ID: 20953
// Function ID: 20954
// Name: pendingRequestTimestamp
// Dependencies: [1113, 3241, 8364, 2]
// Exports: formatPendingRequestSentText

// Module 20953 (pendingRequestTimestamp)
import intl3 from "intl" /* 1113 */;
import _modDef3241 from "module_3241" /* 3241 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8364 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3241.M4NOO3), minutes: _modDef3241["9nem85"], hours: _modDef3241.sJjWRY, yesterday: intl2.string(_modDef3241["7SxW32"]), days: _modDef3241.tVHevX, date: _modDef3241.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
