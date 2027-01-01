// Module ID: 18503
// Function ID: 18504
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18504, 18505, 18506, 18507, 18508, 18509, 18510, 18511]

// Module 18503 (FRAME_BUDGET_MS)
import types from "types" /* 18504 */;
import startFrameMonitor from "startFrameMonitor" /* 18505 */;
import useMountTimerDefault from "useMountTimer" /* 18506 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18507 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18508 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18509 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18510 */;
import MountMeasureDefault from "MountMeasure" /* 18511 */;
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
