// Module ID: 18194
// Function ID: 18195
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18195, 18196, 18197, 18198, 18199, 18200, 18201, 18202]

// Module 18194 (FRAME_BUDGET_MS)
import types from "types" /* 18195 */;
import startFrameMonitor from "startFrameMonitor" /* 18196 */;
import useMountTimerDefault from "useMountTimer" /* 18197 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18198 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18199 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18200 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18201 */;
import MountMeasureDefault from "MountMeasure" /* 18202 */;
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
