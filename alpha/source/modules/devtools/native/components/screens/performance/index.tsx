// Module ID: 18470
// Function ID: 18471
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18471, 18472, 18473, 18474, 18475, 18476, 18477, 18478]

// Module 18470 (FRAME_BUDGET_MS)
import types from "types" /* 18471 */;
import startFrameMonitor from "startFrameMonitor" /* 18472 */;
import useMountTimerDefault from "useMountTimer" /* 18473 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18474 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18475 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18476 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18477 */;
import MountMeasureDefault from "MountMeasure" /* 18478 */;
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
