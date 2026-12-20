// Module ID: 13474
// Function ID: 13475
// Name: useIsStricterMessageRequests
// Dependencies: [13435, 2]
// Exports: default

// Module 13474 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13435 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
