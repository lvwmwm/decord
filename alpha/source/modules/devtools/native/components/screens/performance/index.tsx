// Module ID: 18489
// Function ID: 18490
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18490, 18491, 18492, 18493, 18494, 18495, 18496, 18497]

// Module 18489 (FRAME_BUDGET_MS)
import types from "types" /* 18490 */;
import startFrameMonitor from "startFrameMonitor" /* 18491 */;
import useMountTimerDefault from "useMountTimer" /* 18492 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18493 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18494 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18495 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18496 */;
import MountMeasureDefault from "MountMeasure" /* 18497 */;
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
