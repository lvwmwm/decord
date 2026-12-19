// Module ID: 18251
// Function ID: 18252
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18252, 18253, 18254, 18255, 18256, 18257, 18258, 18259]

// Module 18251 (FRAME_BUDGET_MS)
import types from "types" /* 18252 */;
import startFrameMonitor from "startFrameMonitor" /* 18253 */;
import useMountTimerDefault from "useMountTimer" /* 18254 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18255 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18256 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18257 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18258 */;
import MountMeasureDefault from "MountMeasure" /* 18259 */;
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
