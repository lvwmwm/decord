// Module ID: 14066
// Function ID: 14067
// Name: useIsStricterMessageRequests
// Dependencies: [14027, 2]
// Exports: default

// Module 14066 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 14027 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
