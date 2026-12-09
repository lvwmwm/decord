// Module ID: 17836
// Function ID: 17837
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17837, 17838, 17839, 17840, 17841, 17842, 17843, 17844]

// Module 17836 (FRAME_BUDGET_MS)
import types from "types" /* 17837 */;
import startFrameMonitor from "startFrameMonitor" /* 17838 */;
import useMountTimerDefault from "useMountTimer" /* 17839 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17840 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17841 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17842 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17843 */;
import MountMeasureDefault from "MountMeasure" /* 17844 */;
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
