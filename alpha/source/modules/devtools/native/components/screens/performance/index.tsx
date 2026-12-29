// Module ID: 18411
// Function ID: 18412
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18412, 18413, 18414, 18415, 18416, 18417, 18418, 18419]

// Module 18411 (FRAME_BUDGET_MS)
import types from "types" /* 18412 */;
import startFrameMonitor from "startFrameMonitor" /* 18413 */;
import useMountTimerDefault from "useMountTimer" /* 18414 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18415 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18416 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18417 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18418 */;
import MountMeasureDefault from "MountMeasure" /* 18419 */;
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
