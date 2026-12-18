// Module ID: 13473
// Function ID: 13474
// Name: useIsStricterMessageRequests
// Dependencies: [13434, 2]
// Exports: default

// Module 13473 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13434 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
