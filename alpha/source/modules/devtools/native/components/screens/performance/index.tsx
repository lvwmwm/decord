// Module ID: 18397
// Function ID: 18398
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18398, 18399, 18400, 18401, 18402, 18403, 18404, 18405]

// Module 18397 (FRAME_BUDGET_MS)
import types from "types" /* 18398 */;
import startFrameMonitor from "startFrameMonitor" /* 18399 */;
import useMountTimerDefault from "useMountTimer" /* 18400 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18401 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18402 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18403 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18404 */;
import MountMeasureDefault from "MountMeasure" /* 18405 */;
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
