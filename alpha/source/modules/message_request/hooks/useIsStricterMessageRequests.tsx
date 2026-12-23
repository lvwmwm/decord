// Module ID: 13881
// Function ID: 13882
// Name: useIsStricterMessageRequests
// Dependencies: [13842, 2]
// Exports: default

// Module 13881 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13842 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
