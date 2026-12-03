// Module ID: 17608
// Function ID: 17609
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17609, 17610, 17611, 17612, 17613, 17614, 17615, 17616]

// Module 17608 (FRAME_BUDGET_MS)
import types from "types" /* 17609 */;
import startFrameMonitor from "startFrameMonitor" /* 17610 */;
import useMountTimerDefault from "useMountTimer" /* 17611 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17612 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17613 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17614 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17615 */;
import MountMeasureDefault from "MountMeasure" /* 17616 */;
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
