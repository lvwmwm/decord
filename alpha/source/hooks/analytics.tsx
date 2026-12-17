// Module ID: 11247
// Function ID: 11248
// Name: analytics
// Dependencies: [19, 1259, 2]
// Exports: useAnalyticsContext

// Module 11247 (analytics)
import AnalyticsUtils from "AnalyticsUtils" /* 1259 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("hooks/analytics.tsx");

export function useAnalyticsContext() {
  return react.useContext(AnalyticsUtils.AnalyticsContext);
}
