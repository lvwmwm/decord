// Module ID: 13451
// Function ID: 13452
// Name: useIsStricterMessageRequests
// Dependencies: [13412, 2]
// Exports: default

// Module 13451 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13412 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
