// Module ID: 18388
// Function ID: 18389
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18389, 18390, 18391, 18392, 18393, 18394, 18395, 18396]

// Module 18388 (FRAME_BUDGET_MS)
import types from "types" /* 18389 */;
import startFrameMonitor from "startFrameMonitor" /* 18390 */;
import useMountTimerDefault from "useMountTimer" /* 18391 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18392 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18393 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18394 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18395 */;
import MountMeasureDefault from "MountMeasure" /* 18396 */;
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
