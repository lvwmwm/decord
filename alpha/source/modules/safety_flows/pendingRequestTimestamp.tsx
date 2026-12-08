// Module ID: 20892
// Function ID: 20893
// Name: pendingRequestTimestamp
// Dependencies: [1113, 3240, 8348, 2]
// Exports: formatPendingRequestSentText

// Module 20892 (pendingRequestTimestamp)
import intl3 from "intl" /* 1113 */;
import _modDef3240 from "module_3240" /* 3240 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8348 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3240.M4NOO3), minutes: _modDef3240["9nem85"], hours: _modDef3240.sJjWRY, yesterday: intl2.string(_modDef3240["7SxW32"]), days: _modDef3240.tVHevX, date: _modDef3240.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
