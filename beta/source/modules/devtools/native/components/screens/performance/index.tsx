// Module ID: 17384
// Function ID: 17385
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17385, 17386, 17387, 17388, 17389, 17390, 17391, 17392]

// Module 17384 (FRAME_BUDGET_MS)
import types from "types" /* 17385 */;
import startFrameMonitor from "startFrameMonitor" /* 17386 */;
import useMountTimerDefault from "useMountTimer" /* 17387 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17388 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17389 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17390 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17391 */;
import MountMeasureDefault from "MountMeasure" /* 17392 */;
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
