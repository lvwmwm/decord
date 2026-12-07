// Module ID: 17800
// Function ID: 17801
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17801, 17802, 17803, 17804, 17805, 17806, 17807, 17808]

// Module 17800 (FRAME_BUDGET_MS)
import types from "types" /* 17801 */;
import startFrameMonitor from "startFrameMonitor" /* 17802 */;
import useMountTimerDefault from "useMountTimer" /* 17803 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17804 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17805 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17806 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17807 */;
import MountMeasureDefault from "MountMeasure" /* 17808 */;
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
