// Module ID: 13879
// Function ID: 13880
// Name: useIsStricterMessageRequests
// Dependencies: [13840, 2]
// Exports: default

// Module 13879 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13840 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
