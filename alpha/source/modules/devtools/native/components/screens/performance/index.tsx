// Module ID: 17671
// Function ID: 17672
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17672, 17673, 17674, 17675, 17676, 17677, 17678, 17679]

// Module 17671 (FRAME_BUDGET_MS)
import types from "types" /* 17672 */;
import startFrameMonitor from "startFrameMonitor" /* 17673 */;
import useMountTimerDefault from "useMountTimer" /* 17674 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17675 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17676 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17677 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17678 */;
import MountMeasureDefault from "MountMeasure" /* 17679 */;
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
