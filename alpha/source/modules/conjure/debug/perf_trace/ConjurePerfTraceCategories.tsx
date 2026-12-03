// Module ID: 19451
// Function ID: 19452
// Name: ConjurePerfTraceCategories
// Dependencies: [19452, 19453, 2]
// Exports: perfTraceCategorySet

// Module 19451 (ConjurePerfTraceCategories)
import ConjurePerfTraceAgentCategories from "ConjurePerfTraceAgentCategories" /* 19452 */;
import ConjurePerfTraceLaunchCategories from "ConjurePerfTraceLaunchCategories" /* 19453 */;
import size from "module_2" /* 2 */;

const obj = { agent: ConjurePerfTraceAgentCategories.AGENT_CATEGORY_SET, launch: ConjurePerfTraceLaunchCategories.LAUNCH_CATEGORY_SET };
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceCategories.tsx");

export function perfTraceCategorySet(trace) {
  return obj[trace.category_set];
}
