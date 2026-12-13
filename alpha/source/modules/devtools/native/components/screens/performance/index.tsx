// Module ID: 17941
// Function ID: 17942
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17942, 17943, 17944, 17945, 17946, 17947, 17948, 17949]

// Module 17941 (FRAME_BUDGET_MS)
import types from "types" /* 17942 */;
import startFrameMonitor from "startFrameMonitor" /* 17943 */;
import useMountTimerDefault from "useMountTimer" /* 17944 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17945 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17946 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17947 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17948 */;
import MountMeasureDefault from "MountMeasure" /* 17949 */;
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
