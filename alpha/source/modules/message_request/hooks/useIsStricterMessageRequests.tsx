// Module ID: 13622
// Function ID: 13623
// Name: useIsStricterMessageRequests
// Dependencies: [13583, 2]
// Exports: default

// Module 13622 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13583 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
