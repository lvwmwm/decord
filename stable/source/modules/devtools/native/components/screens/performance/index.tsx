// Module ID: 17801
// Function ID: 17802
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17802, 17803, 17804, 17805, 17806, 17807, 17808, 17809]

// Module 17801 (FRAME_BUDGET_MS)
import types from "types" /* 17802 */;
import startFrameMonitor from "startFrameMonitor" /* 17803 */;
import useMountTimerDefault from "useMountTimer" /* 17804 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17805 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17806 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17807 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17808 */;
import MountMeasureDefault from "MountMeasure" /* 17809 */;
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
