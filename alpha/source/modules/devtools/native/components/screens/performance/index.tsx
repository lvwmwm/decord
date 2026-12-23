// Module ID: 18376
// Function ID: 18377
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18377, 18378, 18379, 18380, 18381, 18382, 18383, 18384]

// Module 18376 (FRAME_BUDGET_MS)
import types from "types" /* 18377 */;
import startFrameMonitor from "startFrameMonitor" /* 18378 */;
import useMountTimerDefault from "useMountTimer" /* 18379 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18380 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18381 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18382 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18383 */;
import MountMeasureDefault from "MountMeasure" /* 18384 */;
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
