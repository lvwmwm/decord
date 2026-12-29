// Module ID: 13959
// Function ID: 13960
// Name: useIsStricterMessageRequests
// Dependencies: [13920, 2]
// Exports: default

// Module 13959 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13920 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
