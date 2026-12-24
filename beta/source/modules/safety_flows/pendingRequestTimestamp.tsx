// Module ID: 21437
// Function ID: 21438
// Name: pendingRequestTimestamp
// Dependencies: [1114, 3361, 8581, 2]
// Exports: formatPendingRequestSentText

// Module 21437 (pendingRequestTimestamp)
import intl3 from "intl" /* 1114 */;
import _modDef3361 from "module_3361" /* 3361 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8581 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3361.M4NOO3), minutes: _modDef3361["9nem85"], hours: _modDef3361.sJjWRY, yesterday: intl2.string(_modDef3361["7SxW32"]), days: _modDef3361.tVHevX, date: _modDef3361.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
