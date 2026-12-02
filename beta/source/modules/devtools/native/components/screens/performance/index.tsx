// Module ID: 17441
// Function ID: 17442
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17442, 17443, 17444, 17445, 17446, 17447, 17448, 17449]

// Module 17441 (FRAME_BUDGET_MS)
import types from "types" /* 17442 */;
import startFrameMonitor from "startFrameMonitor" /* 17443 */;
import useMountTimerDefault from "useMountTimer" /* 17444 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17445 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17446 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17447 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17448 */;
import MountMeasureDefault from "MountMeasure" /* 17449 */;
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
