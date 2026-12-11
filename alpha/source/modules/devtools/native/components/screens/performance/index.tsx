// Module ID: 17902
// Function ID: 17903
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17903, 17904, 17905, 17906, 17907, 17908, 17909, 17910]

// Module 17902 (FRAME_BUDGET_MS)
import types from "types" /* 17903 */;
import startFrameMonitor from "startFrameMonitor" /* 17904 */;
import useMountTimerDefault from "useMountTimer" /* 17905 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17906 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17907 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17908 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17909 */;
import MountMeasureDefault from "MountMeasure" /* 17910 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/devtools/native/components/screens/performance/index.tsx");
for (const key10018 in types) {
  exports[key10018] = types[key10018];
  continue;
}
const startFrameMonitor_export = startFrameMonitor.startFrameMonitor;

export const FRAME_BUDGET_MS = startFrameMonitor.FRAME_BUDGET_MS;
export { startFrameMonitor_export as startFrameMonitor };
export const useMountTimer = useMountTimerDefault;
export const useFrameMonitor = useFrameMonitorDefault;
export const useBenchmarkResults = useBenchmarkResultsDefault;
export const BenchmarkResultsList = BenchmarkResultsListDefault;
export const ScrollBenchmark = ScrollBenchmarkDefault;
export const MountMeasure = MountMeasureDefault;
