// Module ID: 13313
// Function ID: 13314
// Name: useIsStricterMessageRequests
// Dependencies: [13274, 2]
// Exports: default

// Module 13313 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13274 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
