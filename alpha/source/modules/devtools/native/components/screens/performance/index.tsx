// Module ID: 17673
// Function ID: 17674
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17674, 17675, 17676, 17677, 17678, 17679, 17680, 17681]

// Module 17673 (FRAME_BUDGET_MS)
import types from "types" /* 17674 */;
import startFrameMonitor from "startFrameMonitor" /* 17675 */;
import useMountTimerDefault from "useMountTimer" /* 17676 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17677 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17678 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17679 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17680 */;
import MountMeasureDefault from "MountMeasure" /* 17681 */;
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
