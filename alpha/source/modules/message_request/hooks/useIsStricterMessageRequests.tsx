// Module ID: 14079
// Function ID: 14080
// Name: useIsStricterMessageRequests
// Dependencies: [14038, 2]
// Exports: default

// Module 14079 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 14038 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
