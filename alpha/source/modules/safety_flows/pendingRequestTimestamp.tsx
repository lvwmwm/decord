// Module ID: 21454
// Function ID: 21455
// Name: pendingRequestTimestamp
// Dependencies: [1114, 3363, 8585, 2]
// Exports: formatPendingRequestSentText

// Module 21454 (pendingRequestTimestamp)
import intl3 from "intl" /* 1114 */;
import _modDef3363 from "module_3363" /* 3363 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8585 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3363.M4NOO3), minutes: _modDef3363["9nem85"], hours: _modDef3363.sJjWRY, yesterday: intl2.string(_modDef3363["7SxW32"]), days: _modDef3363.tVHevX, date: _modDef3363.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
