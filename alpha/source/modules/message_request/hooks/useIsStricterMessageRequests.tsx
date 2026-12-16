// Module ID: 13554
// Function ID: 13555
// Name: useIsStricterMessageRequests
// Dependencies: [13515, 2]
// Exports: default

// Module 13554 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13515 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
