// Module ID: 17940
// Function ID: 17941
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17941, 17942, 17943, 17944, 17945, 17946, 17947, 17948]

// Module 17940 (FRAME_BUDGET_MS)
import types from "types" /* 17941 */;
import startFrameMonitor from "startFrameMonitor" /* 17942 */;
import useMountTimerDefault from "useMountTimer" /* 17943 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17944 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17945 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17946 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17947 */;
import MountMeasureDefault from "MountMeasure" /* 17948 */;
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
