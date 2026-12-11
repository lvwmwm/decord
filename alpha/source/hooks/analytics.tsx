// Module ID: 11139
// Function ID: 11140
// Name: analytics
// Dependencies: [19, 1258, 2]
// Exports: useAnalyticsContext

// Module 11139 (analytics)
import AnalyticsUtils from "AnalyticsUtils" /* 1258 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("hooks/analytics.tsx");

export function useAnalyticsContext() {
  return react.useContext(AnalyticsUtils.AnalyticsContext);
}
