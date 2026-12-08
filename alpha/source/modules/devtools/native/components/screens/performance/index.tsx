// Module ID: 17814
// Function ID: 17815
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17815, 17816, 17817, 17818, 17819, 17820, 17821, 17822]

// Module 17814 (FRAME_BUDGET_MS)
import types from "types" /* 17815 */;
import startFrameMonitor from "startFrameMonitor" /* 17816 */;
import useMountTimerDefault from "useMountTimer" /* 17817 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17818 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17819 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17820 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17821 */;
import MountMeasureDefault from "MountMeasure" /* 17822 */;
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
