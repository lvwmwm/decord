// Module ID: 21058
// Function ID: 21059
// Name: pendingRequestTimestamp
// Dependencies: [1113, 3270, 8368, 2]
// Exports: formatPendingRequestSentText

// Module 21058 (pendingRequestTimestamp)
import intl3 from "intl" /* 1113 */;
import _modDef3270 from "module_3270" /* 3270 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8368 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3270.M4NOO3), minutes: _modDef3270["9nem85"], hours: _modDef3270.sJjWRY, yesterday: intl2.string(_modDef3270["7SxW32"]), days: _modDef3270.tVHevX, date: _modDef3270.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
