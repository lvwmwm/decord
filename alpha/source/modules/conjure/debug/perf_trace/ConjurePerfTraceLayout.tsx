// Module ID: 7884
// Function ID: 7885
// Name: ConjurePerfTraceLayout
// Dependencies: [32, 7885, 2]
// Exports: collapsedView, expandSubtree, expandedView, extendView, findPerfTraceNode, formatSpanAttrs, overviewView, perfSpanSelfTimes, perfTimelineTicks, perfTraceExtent, perfTraceFinished, perfTraceInterrupted, perfTraceKeys, perfTraceRoot, perfTraceStatus, perfTraceTree, toggleNode, visiblePerfTraceRows

// Module 7884 (ConjurePerfTraceLayout)
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let map, marker, set, set2;

const f94367 = (parent) => null == parent.parent;
const f94368 = (end) => null != end.end;
const f943692 = (depth) => {
  let tmp = depth.depth > 0;
  if (tmp) {
    const children = depth.children;
    tmp = !children.some((significant) => significant.significant);
  }
  return tmp;
};
const f94370 = (item) => {
  let tmp;
  let tmp2;
  [tmp, tmp2] = item;
  combined = tmp;
  if (true !== tmp2) {
    const _String = String;
    const _HermesInternal = HermesInternal;
    combined = "" + tmp + "=" + String(tmp2);
  }
  return combined;
};
function walkNodes(findPerfTraceNodeResult, fn) {
  fn(findPerfTraceNodeResult);
  const tmp2 = findPerfTraceNodeResult.children[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = walkNodes(tmp3, fn);
    continue;
  }
}
function describePerfSpan(nextResult) {
  let combined;
  let substr;
  const name = nextResult.name;
  const searchResult = name.search(/[.:]/);
  const name1 = nextResult.name;
  if (-1 === searchResult) {
    substr = name1;
  } else {
    substr = name1.slice(0, searchResult);
  }
  let str = "";
  if (-1 !== searchResult) {
    const name2 = nextResult.name;
    str = name2.slice(searchResult + 1);
  }
  const str2 = str.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  const str3 = str2.replace(/_/g, " ");
  const formatted = str3.toLowerCase();
  const attrs = nextResult.attrs;
  let cmd;
  if (attrs != null) {
    cmd = attrs.cmd;
  }
  if (cmd == null) {
    const attrs2 = nextResult.attrs;
    let model;
    if (attrs2 != null) {
      model = attrs2.model;
    }
    cmd = model;
  }
  if (cmd == null) {
    const attrs3 = nextResult.attrs;
    let label;
    if (attrs3 != null) {
      label = attrs3.label;
    }
    cmd = label;
  }
  const obj = { service: substr, operation: combined };
  combined = formatted;
  if (typeof cmd === "string") {
    combined = formatted;
    if ("" !== cmd) {
      const _HermesInternal = HermesInternal;
      combined = "" + formatted + " \u00B7 " + cmd;
    }
  }
  return obj;
}
function foldKey(attrs) {
  attrs = attrs.attrs;
  let str = "";
  const name = attrs.name;
  if (null != attrs) {
    const _Object = Object;
    const entries = Object.entries(attrs);
    const mapped = entries.map(f94370);
    str = mapped.join(" ");
  }
  return "" + name + " " + str;
}
function childrenByParent(ended_at) {
  map = new Map();
  const iter = ended_at.spans[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let items = map.get(nextResult.parent);
    if (items == null) {
      items = [];
    }
    let arr = items.push(tmp2);
    let result = map.set(tmp2.parent, items);
    continue;
  }
  const values = map.values();
  for (const item10032 of values) {
    let sorted = item10032.sort((start, start2) => start.start - start2.start);
    continue;
  }
  return map;
}
function coveredMs(arg0, arr, arg2, arg3) {
  let tmp6;
  let tmp7;
  let closure_0 = arg0;
  let closure_1 = arg2;
  let closure_2 = arg3;
  const mapped = arr.map((start) => {
    const items = [Math.max(start.start, closure_1), ];
    as_of = start.end;
    const _Math = Math;
    if (as_of == null) {
      as_of = as_of.as_of;
    }
    items[1] = min(as_of, closure_2);
    return items;
  });
  const found = mapped.filter((item) => {
    let tmp;
    let tmp2;
    [tmp, tmp2] = item;
    return tmp2 > tmp;
  });
  const sorted = found.sort((arg0, arg1) => arg0[0] - arg1[0]);
  let num = 0;
  let num2 = -Infinity;
  const tmp2 = sorted[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    let tmp8 = tmp7;
    if (tmp7 > num2) {
      let _Math = Math;
      num = num + (tmp8 - Math.max(tmp6, num2));
      num2 = tmp8;
    }
    continue;
  }
  return num;
}
let result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceLayout.tsx");

export function perfTraceRoot(spans) {
  spans = spans.spans;
  let found = spans.find(f94367);
  if (found == null) {
    found = null;
  }
  return found;
}
export function perfTraceExtent(trace) {
  const spans = trace.spans;
  const items = [
    1,
    ...spans.map((end) => {
      let as_of = end.end;
      if (as_of == null) {
        as_of = trace.as_of;
      }
      return as_of;
    })
  ];
  return Math.max.apply(items);
}
export function perfTraceStatus(trace) {
  const spans = trace.spans;
  let str = "error";
  if (!spans.some((error) => null != error.error)) {
    const spans1 = trace.spans;
    let found = spans1.find(f94367);
    if (found == null) {
      found = null;
    }
    let ok;
    if (found != null) {
      const attrs = found.attrs;
      if (attrs != null) {
        ok = attrs.ok;
      }
    }
    str = "error";
    if (false !== ok) {
      let tmp4 = !trace.live;
      if (tmp4) {
        const spans2 = trace.spans;
        tmp4 = !spans2.every(f94368);
      }
      str = "error";
      if (!tmp4) {
        const spans3 = trace.spans;
        let str2 = "running";
        if (spans3.every(f94368)) {
          str2 = "ok";
        }
        str = str2;
      }
    }
  }
  return str;
}
export function perfTraceFinished(timingTrace) {
  const spans = timingTrace.spans;
  return spans.every(f94368);
}
export function perfTraceInterrupted(live) {
  let tmp = !live.live;
  if (tmp) {
    const spans = live.spans;
    tmp = !spans.every(f94368);
  }
  return tmp;
}
export function perfTraceTree(spans, arg1) {
  let closure_1 = arg1;
  function isLeaf(buildResult) {
    const hasItem = map.has(buildResult.id);
    return !hasItem && null != buildResult.end && null == buildResult.error;
  }
  map = childrenByParent(spans);
  spans = spans.spans;
  let found = spans.find(f94367);
  if (found == null) {
    found = null;
  }
  if (null == found) {
    return null;
  } else {
    function build(items, depth, arg2, arg3) {
      let children;
      let combined;
      let diff;
      let item10152;
      let items2;
      let items3;
      let obj2;
      let operation;
      let service;
      spans = items;
      closure_1 = depth;
      map = arg2;
      const first = items[0];
      items = [...items.map((start) => start.start)];
      const applyResult = Math.min.apply(items);
      const items1 = [
        ...items.map((end) => {
          let as_of = end.end;
          if (as_of == null) {
            as_of = items.as_of;
          }
          return as_of;
        })
      ];
      const applyResult1 = Math.max.apply(items1);
      let mapped = items.map((end) => {
        let as_of = end.end;
        if (as_of == null) {
          as_of = items.as_of;
        }
        return as_of - end.start;
      });
      if (1 === items.length) {
        let tmp4 = map;
        let items4 = map.get(first.id);
        let tmp5 = null;
        if (items4 == null) {
          items4 = [];
        }
        items2 = items4;
      } else {
        items2 = [];
      }
      let tmp6 = 1 === items.length;
      if (tmp6) {
        tmp6 = null != first.marker;
      }
      let tmp8 = tmp6;
      if (tmp8) {
        tmp8 = null != spans.ended_at;
      }
      if (tmp8) {
        let str = "end";
        tmp8 = "end" === first.marker;
      }
      const tmp12 = null != spans.ended_at && applyResult >= spans.ended_at;
      ({ service, operation } = closure_4(first));
      const tmp13 = closure_4(first);
      const categorizeResult = closure_1.categorize(first, service);
      const tmp14 = closure_1;
      if (1 === items.length) {
        const _HermesInternal2 = HermesInternal;
        combined = "span-" + first.id;
      } else {
        let _HermesInternal = HermesInternal;
        let str2 = "fold-";
        combined = "fold-" + first.id;
      }
      const obj = {
        key: combined,
        depth,
        span: first,
        count: items.length,
        start: applyResult,
        end: applyResult1,
        totalMs: mapped.reduce((acc, item) => acc + item, 0),
        maxMs: Math.max.apply(items3),
        selfMs: diff - coveredMs(tmp11, items2, applyResult, applyResult1),
        running: null == first.end,
        failed: null != first.error,
        parallel: items.some((item) => set.some((end) => {
          const hasItem = item.includes(end);
          let tmp2 = !hasItem;
          if (tmp2) {
            let as_of = end.end;
            const start = item.start;
            const tmp4 = item;
            if (as_of == null) {
              as_of = tmp3.as_of;
            }
            let tmp6 = start < as_of;
            if (tmp6) {
              let as_of2 = tmp4.end;
              const start2 = end.start;
              if (as_of2 == null) {
                as_of2 = tmp3.as_of;
              }
              tmp6 = start2 < as_of2;
            }
            tmp2 = tmp6;
          }
          return tmp2;
        })),
        outlivedParent: applyResult1 > arg3 && !tmp12,
        service,
        operation,
        category: categorizeResult,
        colorSlot: obj2.perfCategoryColorSlotById(tmp14, categorizeResult),
        significant: false,
        marker: tmp6,
        endMark: tmp8,
        children: [],
        descendants: children.reduce((acc, count) => acc + count.count + count.descendants, 0)
      };
      items3 = [...mapped];
      diff = applyResult1 - applyResult;
      obj2 = spans(closure_1[1]);
      map = new Map();
      for (const item10126 of items2) {
        let tmp18 = item10126;
        if (items2(item10126)) {
          set = map.set;
          let tmp22 = build(tmp18);
          let num = map.get(build(tmp18)) ?? 0;
          let result = set(tmp22, num + 1);
        }
        continue;
      }
      const set1 = new Set();
      let num2 = Infinity;
      if (!obj.marker) {
        num2 = applyResult1;
      }
      for (const item10152 of items2) {
        let tmp25Result = tmp25();
        continue;
      }
      children = obj.children;
      return obj;
    }
    let items = [found];
    let num = Infinity;
    let num2 = 0;
    let tmp2 = items;
    const buildResult = build(items, 0, [], Infinity);
    let closure_4 = 0.1 * (buildResult.end - buildResult.start);
    let tmp4 = isLeaf;
    let tmp5 = isLeaf(buildResult, (marker) => {
      marker = marker.marker;
      if (!marker) {
        let totalMs;
        if (marker.count > 1) {
          totalMs = marker.totalMs;
        } else {
          totalMs = marker.end - marker.start;
        }
        marker = totalMs >= closure_4;
      }
      marker.significant = marker;
    });
    return buildResult;
  }
}
export function visiblePerfTraceRows(key, arg1) {
  let collapsed = arg1;
  let items = [];
  function walk(key) {
    collapsed = key;
    function flush() {
      let items1;
      let max;
      let min;
      if (1 === closure_1.length) {
        walk(closure_1[0]);
      } else if (closure_1.length > 1) {
        const _HermesInternal = HermesInternal;
        const push = items.push;
        const _Math = Math;
        const obj = {
          kind: "smaller",
          key: "smaller-" + closure_1[0].key,
          parentKey: key.key,
          depth: key.depth + 1,
          count: closure_1.reduce((acc, count) => acc + count.count, 0),
          start: HermesBuiltin.apply(min, items, Math),
          end: HermesBuiltin.apply(max, items1, Math),
          totalMs: closure_1.reduce((acc, count) => {
              let totalMs;
              if (count.count > 1) {
                totalMs = count.totalMs;
              } else {
                totalMs = count.end - count.start;
              }
              return acc + totalMs;
            }, 0)
        };
        min = Math.min;
        items = [];
        HermesBuiltin.arraySpread(items, closure_1.map((start) => start.start), 0);
        const _Math2 = Math;
        const _Math3 = Math;
        max = Math.max;
        items1 = [];
        HermesBuiltin.arraySpread(items1, closure_1.map((end) => end.end), 0);
        const _Math4 = Math;
        push(obj);
      }
      closure_1 = [];
    }
    let obj = { kind: "node", key: key.key, node: key };
    items.push(obj);
    collapsed = collapsed.collapsed;
    const tmp2 = collapsed;
    if (!collapsed.has(key.key)) {
      const revealed = tmp2.revealed;
      items = [];
      const children = key.children;
      const hasItem = revealed.has(key.key);
      const iter = children[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp8 = nextResult;
        if (!hasItem) {
          if (!tmp8.significant) {
            let arr2 = items.push(tmp8);
          }
          continue;
        }
        let flushResult = flush();
        let tmp16 = walk(tmp8);
      }
      flush();
    }
  }
  walk(key);
  return items;
}
export function overviewView(children) {
  const f94369 = f943692;
  const obj = { collapsed: set, revealed: new Set() };
  function walk(children) {
    const tmp = children.children.length > 0 && f94385(children);
    if (tmp) {
      set.add(children.key);
    }
    children = children.children;
    for (const item10016 of children) {
      let tmp6 = walk(item10016);
      continue;
    }
  }
  set = new Set();
  walk(children);
  new Set();
  return obj;
}
export function extendView(collapsed, memo, current) {
  const f94369 = f943692;
  function walk(children) {
    const tmp = children.children.length > 0 && f94385(children);
    if (tmp) {
      set.add(children.key);
    }
    children = children.children;
    for (const item10016 of children) {
      let tmp6 = walk(item10016);
      continue;
    }
  }
  set = new Set();
  walk(memo);
  const self = this;
  new Set();
  const items = [...set];
  const found = items.filter((item) => !current.has(item));
  let tmp4 = collapsed;
  if (0 !== found.length) {
    const obj = { collapsed: set2 };
    const merged = Object.assign(collapsed);
    const _Set = Set;
    const items1 = [];
    HermesBuiltin.arraySpread(items1, found, HermesBuiltin.arraySpread(items1, collapsed.collapsed, 0));
    const self2 = this;
    const self3 = this;
    tmp4 = obj;
    set2 = new Set(items1);
  }
  return tmp4;
}
export function perfTraceKeys(memo) {
  set = new Set();
  walkNodes(memo, (key) => set.add(key.key));
  return set;
}
export function expandedView(children) {
  let set1;
  const f94384 = () => true;
  const obj = { collapsed: new Set(), revealed: set1 };
  new Set();
  set1 = new Set();
  function walk(children) {
    const tmp = children.children.length > 0 && f94385(children);
    if (tmp) {
      set.add(children.key);
    }
    children = children.children;
    for (const item10016 of children) {
      let tmp6 = walk(item10016);
      continue;
    }
  }
  walk(children);
  return obj;
}
export function collapsedView(children) {
  const f94385 = (depth) => depth.depth > 0;
  const obj = { collapsed: set, revealed: new Set() };
  set = new Set();
  function walk(children) {
    const tmp = children.children.length > 0 && f94385(children);
    if (tmp) {
      set.add(children.key);
    }
    children = children.children;
    for (const item10016 of children) {
      let tmp6 = walk(item10016);
      continue;
    }
  }
  walk(children);
  new Set();
  return obj;
}
export function toggleNode(collapsed, findPerfTraceNodeResult) {
  let revealed;
  collapsed = collapsed.collapsed;
  if (collapsed.has(findPerfTraceNodeResult.key)) {
    const _Set2 = Set;
    const self3 = this;
    const self4 = this;
    set = new Set(collapsed.collapsed);
    set.delete(findPerfTraceNodeResult.key);
    const children = findPerfTraceNodeResult.children;
    const obj2 = { collapsed: set, revealed };
    if (children.some((significant) => significant.significant)) {
      revealed = collapsed.revealed;
    } else {
      const _Set3 = Set;
      const self5 = this;
      const self6 = this;
      const set1 = new Set(collapsed.revealed);
      revealed = set1.add(findPerfTraceNodeResult.key);
    }
    return obj2;
  } else {
    const obj = { collapsed: set2.add(findPerfTraceNodeResult.key) };
    const merged = Object.assign(collapsed);
    const _Set = Set;
    const self = this;
    const self2 = this;
    set2 = new Set(collapsed.collapsed);
    return obj;
  }
}
export function expandSubtree(collapsed, findPerfTraceNodeResult) {
  collapsed = new Set(collapsed.collapsed);
  const revealed = new Set(collapsed.revealed);
  walkNodes(findPerfTraceNodeResult, (key) => {
    collapsed.delete(key.key);
    revealed.add(key.key);
  });
  return { collapsed, revealed };
}
export function findPerfTraceNode(findPerfTraceNodeResult, arg1) {
  let closure_0 = arg1;
  let c1 = null;
  walkNodes(findPerfTraceNodeResult, (key) => {
    if (key.key === closure_0) {
      c1 = key;
    }
  });
  return c1;
}
export function perfSpanSelfTimes(ended_at) {
  let closure_0 = ended_at;
  let closure_1 = childrenByParent(ended_at);
  let num = ended_at.ended_at;
  if (num == null) {
    num = Infinity;
  }
  const spans = ended_at.spans;
  map = new Map(spans.map((start) => {
    const bound = Math.min(start.start, num);
    let as_of = start.end;
    const _Math = Math;
    const tmp = num;
    if (as_of == null) {
      as_of = tmp3.as_of;
    }
    const minResult = min(as_of, tmp);
    const items = [start.id, ];
    const diff = minResult - bound;
    let items1 = closure_1.get(start.id);
    const tmp6 = coveredMs;
    if (items1 == null) {
      items1 = [];
    }
    items[1] = diff - tmp6(ended_at, items1, bound, minResult);
    return items;
  }));
  return map;
}
export function perfTimelineTicks(arg0) {
  let num;
  const result = arg0 / 6;
  require = result;
  let closure_1 = 10 ** Math.floor(Math.log10(result));
  const items = [1, 2, 5, 10];
  const mapped = items.map((item) => item * closure_1);
  let found = mapped.find((item) => item >= require);
  if (found == null) {
    found = result;
  }
  const items1 = [];
  for (let num = 0; num <= arg0; num = num + found) {
    let arr = items1.push(num);
  }
  return items1;
}
export function formatSpanAttrs(attrs) {
  let str = "";
  if (null != attrs) {
    const _Object = Object;
    const entries = Object.entries(attrs);
    const mapped = entries.map(f94370);
    str = mapped.join(" ");
  }
  return str;
}
export { describePerfSpan };
