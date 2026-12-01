// Module ID: 13438
// Function ID: 13439
// Name: useIsStricterMessageRequests
// Dependencies: [13400, 2]
// Exports: default

// Module 13438 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13400 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
