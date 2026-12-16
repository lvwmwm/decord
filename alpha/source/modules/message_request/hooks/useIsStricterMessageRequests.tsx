// Module ID: 13556
// Function ID: 13557
// Name: useIsStricterMessageRequests
// Dependencies: [13517, 2]
// Exports: default

// Module 13556 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13517 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
