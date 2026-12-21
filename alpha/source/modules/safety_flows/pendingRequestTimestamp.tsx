// Module ID: 21316
// Function ID: 21317
// Name: pendingRequestTimestamp
// Dependencies: [1114, 3298, 8483, 2]
// Exports: formatPendingRequestSentText

// Module 21316 (pendingRequestTimestamp)
import intl3 from "intl" /* 1114 */;
import _modDef3298 from "module_3298" /* 3298 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8483 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  let intl;
  let intl2;
  const time = { seconds: intl.string(_modDef3298.M4NOO3), minutes: _modDef3298["9nem85"], hours: _modDef3298.sJjWRY, yesterday: intl2.string(_modDef3298["7SxW32"]), days: _modDef3298.tVHevX, date: _modDef3298.q6jzya };
  intl = intl3.intl;
  intl2 = intl3.intl;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  const obj = FamilyCenterUtils;
  return obj.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}
