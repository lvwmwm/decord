// Module ID: 18037
// Function ID: 18038
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18038, 18039, 18040, 18041, 18042, 18043, 18044, 18045]

// Module 18037 (FRAME_BUDGET_MS)
import types from "types" /* 18038 */;
import startFrameMonitor from "startFrameMonitor" /* 18039 */;
import useMountTimerDefault from "useMountTimer" /* 18040 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18041 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18042 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18043 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18044 */;
import MountMeasureDefault from "MountMeasure" /* 18045 */;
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
