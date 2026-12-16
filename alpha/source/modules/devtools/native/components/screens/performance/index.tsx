// Module ID: 18040
// Function ID: 18041
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18041, 18042, 18043, 18044, 18045, 18046, 18047, 18048]

// Module 18040 (FRAME_BUDGET_MS)
import types from "types" /* 18041 */;
import startFrameMonitor from "startFrameMonitor" /* 18042 */;
import useMountTimerDefault from "useMountTimer" /* 18043 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18044 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18045 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18046 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18047 */;
import MountMeasureDefault from "MountMeasure" /* 18048 */;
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
