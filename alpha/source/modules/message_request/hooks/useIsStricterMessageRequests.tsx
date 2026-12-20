// Module ID: 13717
// Function ID: 13718
// Name: useIsStricterMessageRequests
// Dependencies: [13678, 2]
// Exports: default

// Module 13717 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13678 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
