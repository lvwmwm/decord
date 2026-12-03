// Module ID: 20986
// Function ID: 20987
// Name: pendingRequestTimestamp
// Dependencies: [1112, 3256, 8303, 2]
// Exports: formatPendingRequestSentText

// Module 20986 (pendingRequestTimestamp)
import intl3 from "intl" /* 1112 */;
import _modDef3256 from "module_3256" /* 3256 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8303 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3256.M4NOO3), minutes: _modDef3256["9nem85"], hours: _modDef3256.sJjWRY, yesterday: intl2.string(_modDef3256["7SxW32"]), days: _modDef3256.tVHevX, date: _modDef3256.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
