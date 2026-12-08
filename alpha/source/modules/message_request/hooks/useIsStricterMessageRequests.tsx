// Module ID: 13367
// Function ID: 13368
// Name: useIsStricterMessageRequests
// Dependencies: [13328, 2]
// Exports: default

// Module 13367 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13328 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
