// Module ID: 13391
// Function ID: 13392
// Name: useIsStricterMessageRequests
// Dependencies: [13352, 2]
// Exports: default

// Module 13391 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13352 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
