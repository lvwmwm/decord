// Module ID: 18076
// Function ID: 18077
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18077, 18078, 18079, 18080, 18081, 18082, 18083, 18084]

// Module 18076 (FRAME_BUDGET_MS)
import types from "types" /* 18077 */;
import startFrameMonitor from "startFrameMonitor" /* 18078 */;
import useMountTimerDefault from "useMountTimer" /* 18079 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18080 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18081 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18082 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18083 */;
import MountMeasureDefault from "MountMeasure" /* 18084 */;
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
