// Module ID: 13762
// Function ID: 13763
// Name: useIsStricterMessageRequests
// Dependencies: [13723, 2]
// Exports: default

// Module 13762 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13723 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
