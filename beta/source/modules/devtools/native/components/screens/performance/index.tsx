// Module ID: 17799
// Function ID: 17800
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17800, 17801, 17802, 17803, 17804, 17805, 17806, 17807]

// Module 17799 (FRAME_BUDGET_MS)
import types from "types" /* 17800 */;
import startFrameMonitor from "startFrameMonitor" /* 17801 */;
import useMountTimerDefault from "useMountTimer" /* 17802 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17803 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17804 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17805 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17806 */;
import MountMeasureDefault from "MountMeasure" /* 17807 */;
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
