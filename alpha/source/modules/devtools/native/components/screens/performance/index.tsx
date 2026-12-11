// Module ID: 17881
// Function ID: 17882
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17882, 17883, 17884, 17885, 17886, 17887, 17888, 17889]

// Module 17881 (FRAME_BUDGET_MS)
import types from "types" /* 17882 */;
import startFrameMonitor from "startFrameMonitor" /* 17883 */;
import useMountTimerDefault from "useMountTimer" /* 17884 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17885 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17886 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17887 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17888 */;
import MountMeasureDefault from "MountMeasure" /* 17889 */;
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
