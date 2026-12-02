// Module ID: 9811
// Function ID: 9812
// Name: analytics
// Dependencies: [19, 1257, 2]
// Exports: useAnalyticsContext

// Module 9811 (analytics)
import AnalyticsUtils from "AnalyticsUtils" /* 1257 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("hooks/analytics.tsx");

export function useAnalyticsContext() {
  return react.useContext(AnalyticsUtils.AnalyticsContext);
}
