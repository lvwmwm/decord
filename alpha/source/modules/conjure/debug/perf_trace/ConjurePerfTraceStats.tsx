// Module ID: 19959
// Function ID: 19960
// Name: ConjurePerfTraceStats
// Dependencies: [15734, 19960, 2]
// Exports: perfTraceStats, sumPerfTraceStats

// Module 19959 (ConjurePerfTraceStats)
import ConjurePerfTraceLayout from "ConjurePerfTraceLayout" /* 15734 */;
import ConjurePerfTraceCategories from "ConjurePerfTraceCategories" /* 19960 */;
import size from "module_2" /* 2 */;

let id, map, set;

const f122998 = (acc, ms) => acc + ms.ms;
function categoryTotals(item, perfTraceCategorySetResult) {
  let obj = ConjurePerfTraceLayout;
  const perfSpanSelfTimesResult = obj.perfSpanSelfTimes(item, perfTraceCategorySetResult.sharedTime);
  map = new Map();
  const iter = item.spans[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let obj4 = ConjurePerfTraceLayout;
    let categorizeResult = perfTraceCategorySetResult.categorize(nextResult, obj4.describePerfSpan(nextResult).service);
    let num = perfSpanSelfTimesResult.get(nextResult.id);
    if (num == null) {
      num = 0;
    }
    let tmp5 = num;
    set = map.set;
    let num2 = map.get(categorizeResult);
    if (num2 == null) {
      num2 = 0;
    }
    let result = set(categorizeResult, num2 + tmp5);
    continue;
  }
  const categories = perfTraceCategorySetResult.categories;
  return categories.map((id) => {
    let num;
    id = id.id;
    const obj = { category: id, ms: num };
    num = map.get(id);
    if (num == null) {
      num = 0;
    }
    return obj;
  });
}
let result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceStats.tsx");

export function perfTraceStats(trace) {
  const obj = ConjurePerfTraceCategories;
  const perfTraceCategorySetResult = obj.perfTraceCategorySet(trace);
  const arr = categoryTotals(trace, perfTraceCategorySetResult);
  let summaryResult = null;
  if (null != perfTraceCategorySetResult.summary) {
    const items = [trace];
    summaryResult = perfTraceCategorySetResult.summary(items);
  }
  const obj2 = { categorySet: perfTraceCategorySetResult, categories: arr, busyMs: arr.reduce(f122998, 0), summary: summaryResult };
  return obj2;
}
export function sumPerfTraceStats(AGENT_CATEGORY_SET, memo) {
  let closure_0 = AGENT_CATEGORY_SET;
  const mapped = memo.map((item) => categoryTotals(item, AGENT_CATEGORY_SET));
  const categories = AGENT_CATEGORY_SET.categories;
  const mapped1 = categories.map((category, index) => {
    let closure_0 = index;
    const obj = { category: category.id, ms: mapped.reduce((acc, item) => acc + item[closure_0].ms, 0) };
    return obj;
  });
  let summaryResult = null;
  const reduced = mapped.reduce((acc, arr) => acc + arr.reduce(f122998, 0), 0);
  if (null != AGENT_CATEGORY_SET.summary) {
    summaryResult = AGENT_CATEGORY_SET.summary(memo);
  }
  let obj = { categorySet: AGENT_CATEGORY_SET, categories: mapped1, busyMs: reduced, summary: summaryResult };
  return obj;
}
