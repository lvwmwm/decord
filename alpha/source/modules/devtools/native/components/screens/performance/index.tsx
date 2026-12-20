// Module ID: 18254
// Function ID: 18255
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18255, 18256, 18257, 18258, 18259, 18260, 18261, 18262]

// Module 18254 (FRAME_BUDGET_MS)
import types from "types" /* 18255 */;
import startFrameMonitor from "startFrameMonitor" /* 18256 */;
import useMountTimerDefault from "useMountTimer" /* 18257 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18258 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18259 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18260 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18261 */;
import MountMeasureDefault from "MountMeasure" /* 18262 */;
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
