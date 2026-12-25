// Module ID: 18389
// Function ID: 18390
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18390, 18391, 18392, 18393, 18394, 18395, 18396, 18397]

// Module 18389 (FRAME_BUDGET_MS)
import types from "types" /* 18390 */;
import startFrameMonitor from "startFrameMonitor" /* 18391 */;
import useMountTimerDefault from "useMountTimer" /* 18392 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18393 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18394 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18395 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18396 */;
import MountMeasureDefault from "MountMeasure" /* 18397 */;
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
