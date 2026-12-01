// Module ID: 13437
// Function ID: 13438
// Name: useIsStricterMessageRequests
// Dependencies: [13399, 2]
// Exports: default

// Module 13437 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13399 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
