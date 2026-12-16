// Module ID: 13359
// Function ID: 13360
// Name: useIsStricterMessageRequests
// Dependencies: [13320, 2]
// Exports: default

// Module 13359 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13320 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
