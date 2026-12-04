// Module ID: 13496
// Function ID: 13497
// Name: useIsStricterMessageRequests
// Dependencies: [13458, 2]
// Exports: default

// Module 13496 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13458 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
