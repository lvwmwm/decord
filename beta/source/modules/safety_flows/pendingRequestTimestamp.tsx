// Module ID: 20436
// Function ID: 20437
// Name: pendingRequestTimestamp
// Dependencies: [1112, 3176, 8220, 2]
// Exports: formatPendingRequestSentText

// Module 20436 (pendingRequestTimestamp)
import intl3 from "intl" /* 1112 */;
import _modDef3176 from "module_3176" /* 3176 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8220 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3176.M4NOO3), minutes: _modDef3176["9nem85"], hours: _modDef3176.sJjWRY, yesterday: intl2.string(_modDef3176["7SxW32"]), days: _modDef3176.tVHevX, date: _modDef3176.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
