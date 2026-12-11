// Module ID: 13434
// Function ID: 13435
// Name: useIsStricterMessageRequests
// Dependencies: [13395, 2]
// Exports: default

// Module 13434 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13395 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
