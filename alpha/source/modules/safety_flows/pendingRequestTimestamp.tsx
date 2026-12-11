// Module ID: 21032
// Function ID: 21033
// Name: pendingRequestTimestamp
// Dependencies: [1113, 3247, 8405, 2]
// Exports: formatPendingRequestSentText

// Module 21032 (pendingRequestTimestamp)
import intl3 from "intl" /* 1113 */;
import _modDef3247 from "module_3247" /* 3247 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8405 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3247.M4NOO3), minutes: _modDef3247["9nem85"], hours: _modDef3247.sJjWRY, yesterday: intl2.string(_modDef3247["7SxW32"]), days: _modDef3247.tVHevX, date: _modDef3247.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
