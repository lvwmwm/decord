// Module ID: 17948
// Function ID: 17949
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17949, 17950, 17951, 17952, 17953, 17954, 17955, 17956]

// Module 17948 (FRAME_BUDGET_MS)
import types from "types" /* 17949 */;
import startFrameMonitor from "startFrameMonitor" /* 17950 */;
import useMountTimerDefault from "useMountTimer" /* 17951 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17952 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17953 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17954 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17955 */;
import MountMeasureDefault from "MountMeasure" /* 17956 */;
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
