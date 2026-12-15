// Module ID: 19539
// Function ID: 19540
// Name: ConjurePerfTraceCategories
// Dependencies: [19540, 19541, 2]
// Exports: perfTraceCategorySet

// Module 19539 (ConjurePerfTraceCategories)
import ConjurePerfTraceAgentCategories from "ConjurePerfTraceAgentCategories" /* 19540 */;
import ConjurePerfTraceLaunchCategories from "ConjurePerfTraceLaunchCategories" /* 19541 */;
import size from "module_2" /* 2 */;

const obj = { agent: ConjurePerfTraceAgentCategories.AGENT_CATEGORY_SET, launch: ConjurePerfTraceLaunchCategories.LAUNCH_CATEGORY_SET };
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceCategories.tsx");

export function perfTraceCategorySet(trace) {
  return obj[trace.category_set];
}
