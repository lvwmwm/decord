// Module ID: 11061
// Function ID: 11062
// Name: analytics
// Dependencies: [19, 1258, 2]
// Exports: useAnalyticsContext

// Module 11061 (analytics)
import AnalyticsUtils from "AnalyticsUtils" /* 1258 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("hooks/analytics.tsx");

export function useAnalyticsContext() {
  return react.useContext(AnalyticsUtils.AnalyticsContext);
}
