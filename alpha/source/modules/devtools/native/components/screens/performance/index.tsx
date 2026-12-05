// Module ID: 17751
// Function ID: 17752
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17752, 17753, 17754, 17755, 17756, 17757, 17758, 17759]

// Module 17751 (FRAME_BUDGET_MS)
import types from "types" /* 17752 */;
import startFrameMonitor from "startFrameMonitor" /* 17753 */;
import useMountTimerDefault from "useMountTimer" /* 17754 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17755 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17756 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17757 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17758 */;
import MountMeasureDefault from "MountMeasure" /* 17759 */;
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
