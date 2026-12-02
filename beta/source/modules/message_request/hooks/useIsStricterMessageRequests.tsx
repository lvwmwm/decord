// Module ID: 13495
// Function ID: 13496
// Name: useIsStricterMessageRequests
// Dependencies: [13457, 2]
// Exports: default

// Module 13495 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13457 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
