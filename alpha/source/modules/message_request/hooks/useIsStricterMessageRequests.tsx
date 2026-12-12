// Module ID: 13467
// Function ID: 13468
// Name: useIsStricterMessageRequests
// Dependencies: [13428, 2]
// Exports: default

// Module 13467 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13428 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
