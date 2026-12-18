// Module ID: 13645
// Function ID: 13646
// Name: useIsStricterMessageRequests
// Dependencies: [13606, 2]
// Exports: default

// Module 13645 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13606 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
