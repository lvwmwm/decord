// Module ID: 19950
// Function ID: 19951
// Name: ConjurePerfTraceFormat
// Dependencies: [32, 19951, 1114, 4499, 15720, 19952, 2]
// Exports: formatDuration, formatSpanCount, formatTokens, perfCategoryTotal, perfNodeSections, perfNodeTimeLabel, perfSmallerLabel, perfTickLabel, perfTraceDuration, perfTraceSummary

// Module 19950 (ConjurePerfTraceFormat)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjurePerfTraceLayout from "ConjurePerfTraceLayout" /* 15720 */;
import ConjurePerfTraceRounding from "ConjurePerfTraceRounding" /* 19951 */;
import ConjureTimeFormat from "ConjureTimeFormat" /* 19952 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let map;

function formatPerfMs(start) {
  let combined;
  const obj = ConjurePerfTraceRounding;
  const roundPerfMsResult = obj.roundPerfMs(start);
  if (roundPerfMsResult < 1000) {
    const _HermesInternal2 = HermesInternal;
    combined = "" + roundPerfMsResult + "ms";
  } else {
    const result = roundPerfMsResult / 1000;
    const _HermesInternal = HermesInternal;
    combined = "" + result.toFixed(1) + "s";
  }
  return combined;
}
function perfNodeDuration(node) {
  let combined;
  let totalMs;
  if (node.count > 1) {
    totalMs = node.totalMs;
  } else {
    totalMs = node.end - node.start;
  }
  const obj = ConjurePerfTraceRounding;
  const roundPerfMsResult = obj.roundPerfMs(totalMs);
  if (roundPerfMsResult < 1000) {
    const _HermesInternal2 = HermesInternal;
    combined = "" + roundPerfMsResult + "ms";
  } else {
    const result = roundPerfMsResult / 1000;
    const _HermesInternal = HermesInternal;
    combined = "" + result.toFixed(1) + "s";
  }
  return combined;
}
function sectionFor(service, str) {
  str = "Arguments";
  if ("args" !== str) {
    str = "Arguments";
    if (!str.startsWith("arg ")) {
      let str5 = "Result";
      if ("result" !== str) {
        str5 = "Result";
        if ("result_chars" !== str) {
          let str7 = "Details";
          if ("model" === service.service) {
            str7 = "Usage";
          }
          str5 = str7;
        }
      }
      str = str5;
    }
  }
  return str;
}
function detail(Start, value) {
  let hasItem;
  const obj = { label: Start, value, block: hasItem };
  hasItem = value.length > 80 || value.includes("\n");
  return obj;
}
function formatUsd(toFixed) {
  let num = 2;
  toFixed = toFixed.toFixed;
  if (toFixed < 1) {
    num = 3;
  }
  return "$" + toFixed(num);
}
let set = new Set(["queue_ms", "dns_ms", "connect_ms", "tls_ms", "request_ms", "download_ms"]);
let closure_7 = ["Arguments", "Result", "Usage", "Details"];
let result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceFormat.tsx");

export const PERF_STATUS_LABELS = { running: "Running", ok: "Done", error: "Failed" };
export function formatDuration(arg0) {
  let combined;
  if (arg0 < 1000) {
    const _HermesInternal2 = HermesInternal;
    combined = "" + arg0 + "ms";
  } else {
    const result = arg0 / 1000;
    const _HermesInternal = HermesInternal;
    combined = "" + result.toFixed(1) + "s";
  }
  return combined;
}
export function formatTokens(reduced1) {
  if (reduced1 < 1000) {
    const _String = String;
    return String(reduced1);
  } else if (reduced1 >= 1000000) {
    const result = reduced1 / 1000000;
    const _HermesInternal2 = HermesInternal;
    return "" + result.toFixed(1) + "M";
  } else {
    let toFixedResult;
    const result1 = reduced1 / 1000;
    if (result1 < 10) {
      toFixedResult = result1.toFixed(1);
    } else {
      const _Math = Math;
      toFixedResult = Math.round(result1);
    }
    const _HermesInternal = HermesInternal;
    return "" + toFixedResult + "k";
  }
}
export { formatPerfMs };
export function formatSpanCount(reduced, arg1) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "span";
  }
  let str2 = "s";
  if (1 === reduced) {
    str2 = "";
  }
  return "" + reduced + " " + str + str2;
}
export { perfNodeDuration };
export function perfNodeTimeLabel(marker) {
  let combined1;
  if (marker.marker) {
    let combined;
    const start = marker.start;
    const obj3 = ConjurePerfTraceRounding;
    const roundPerfMsResult = obj3.roundPerfMs(start);
    if (roundPerfMsResult < 1000) {
      const _HermesInternal4 = HermesInternal;
      combined = "" + roundPerfMsResult + "ms";
    } else {
      const result = roundPerfMsResult / 1000;
      const _HermesInternal3 = HermesInternal;
      combined = "" + result.toFixed(1) + "s";
    }
    const _HermesInternal5 = HermesInternal;
    combined1 = "at " + combined;
  } else {
    let totalMs;
    if (marker.count > 1) {
      totalMs = marker.totalMs;
    } else {
      totalMs = marker.end - marker.start;
    }
    const obj = ConjurePerfTraceRounding;
    const roundPerfMsResult1 = obj.roundPerfMs(totalMs);
    if (roundPerfMsResult1 < 1000) {
      const _HermesInternal2 = HermesInternal;
      combined1 = "" + roundPerfMsResult1 + "ms";
    } else {
      const result1 = roundPerfMsResult1 / 1000;
      const _HermesInternal = HermesInternal;
      combined1 = "" + result1.toFixed(1) + "s";
    }
  }
  return combined1;
}
export function perfSmallerLabel(row) {
  const intl = intl2.intl;
  const obj = { count: row.count };
  return intl.formatToPlainString(_modDef4499.nGUkob, obj);
}
export function perfTickLabel(totalMs) {
  let str = "0";
  if (0 !== totalMs) {
    let combined;
    const obj = ConjurePerfTraceRounding;
    const roundPerfMsResult = obj.roundPerfMs(totalMs);
    if (roundPerfMsResult < 1000) {
      const _HermesInternal2 = HermesInternal;
      combined = "" + roundPerfMsResult + "ms";
    } else {
      const result = roundPerfMsResult / 1000;
      const _HermesInternal = HermesInternal;
      combined = "" + result.toFixed(1) + "s";
    }
    str = combined;
  }
  return str;
}
export function perfNodeSections(node) {
  let str17;
  let tmp27;
  let items = [detail("Start", "+" + formatPerfMs(node.start))];
  if (!node.marker) {
    items.push(detail("Duration", perfNodeDuration(node)));
  }
  if (node.count > 1) {
    const _String = String;
    const push = items.push;
    const tmp2Result = detail("Calls", String(node.count));
    const tmp2Result2 = detail("Longest call", formatPerfMs(node.maxMs));
    push(tmp2Result, tmp2Result2, detail("Spread over", formatPerfMs(node.end - node.start)));
  } else if (node.children.length > 0) {
    const tmp3Result = formatPerfMs(node.selfMs);
    let combined = tmp3Result;
    const push2 = items.push;
    if (null != node.span.requestTiming) {
      const _HermesInternal = HermesInternal;
      combined = "" + tmp3Result + " outside visible child calls";
    }
    push2(detail("Self time", combined));
  }
  const waits_on = node.span.waits_on;
  if (null != waits_on) {
    const _HermesInternal2 = HermesInternal;
    items.push(detail("Waited on", "" + waits_on.span_name + " in " + waits_on.trace_name));
  }
  let str11 = null;
  if (node.parallel) {
    str11 = "ran in parallel with a sibling";
  }
  const items1 = [str11, , ];
  let str12 = null;
  if (node.running) {
    str12 = "still running";
  }
  items1[1] = str12;
  let str13 = null;
  if (node.outlivedParent) {
    str13 = "outlived its parent";
  }
  items1[2] = str13;
  const found = items1.filter((item) => null != item);
  if (found.length > 0) {
    items.push(detail("Notes", found.join(", ")));
  }
  if (null != node.span.error) {
    items.push(detail("Error", node.span.error));
  }
  map = new Map();
  let obj = {};
  const merged = Object.assign(node.span.attrs);
  let details = null;
  if (1 === node.count) {
    details = node.span.details;
  }
  const merged1 = Object.assign(details);
  const entries = Object.entries(obj);
  const tmp23 = entries[Symbol.iterator]();
  while (tmp23 !== undefined) {
    let tmp26 = _slicedToArray(tmp24, 2);
    [str17, tmp27] = tmp26;
    if (null == node.span.requestTiming) {
      let StringResult;
      let tmp32 = sectionFor(node, str17);
      if ("cost_usd" === str17) {
        let _Number = Number;
        StringResult = formatUsd(Number(tmp27));
      } else {
        let _String2 = String;
        StringResult = String(tmp27);
      }
      let tmp37 = StringResult;
      set = map.set;
      let items4 = map.get(tmp32);
      if (items4 == null) {
        items4 = [];
      }
      let items2 = [];
      let arraySpreadResult = HermesBuiltin.arraySpread(items2, items4, 0);
      items2[arraySpreadResult] = detail(str17.replace(/_/g, " "), tmp37);
      let result = set(tmp32, items2);
    }
    continue;
  }
  const items3 = [
    { title: null, rows: items },
    ...closure_7.flatMap((title) => {
      let items;
      const value = map.get(title);
      if (null == value) {
        items = [];
      } else {
        items = [{ title, rows: value }];
        const obj = { title, rows: value };
      }
      return items;
    })
  ];
  return items3;
}
export function perfCategoryTotal(stats, id) {
  let closure_0 = id;
  const categories = stats.categories;
  const found = categories.find((category) => category.category === closure_0);
  let num;
  if (found != null) {
    num = found.ms;
  }
  if (num == null) {
    num = 0;
  }
  let combined1 = null;
  if (0 !== num) {
    combined1 = null;
    if (0 !== stats.busyMs) {
      let combined;
      const _Math = Math;
      const rounded = Math.round(num / stats.busyMs * 100);
      const obj2 = ConjurePerfTraceRounding;
      const roundPerfMsResult = obj2.roundPerfMs(num);
      if (roundPerfMsResult < 1000) {
        const _HermesInternal2 = HermesInternal;
        combined = "" + roundPerfMsResult + "ms";
      } else {
        const result = roundPerfMsResult / 1000;
        const _HermesInternal = HermesInternal;
        combined = "" + result.toFixed(1) + "s";
      }
      const _HermesInternal3 = HermesInternal;
      combined1 = "" + rounded + "% \u00B7 " + combined;
    }
  }
  return combined1;
}
export { formatUsd };
export function perfTraceDuration(trace) {
  if (null != trace.headline) {
    const label = trace.headline.label;
    const result = trace.headline.ms / 1000;
    const _HermesInternal2 = HermesInternal;
    return "" + label + " " + result.toFixed(2) + "s";
  } else {
    let str;
    const obj4 = ConjurePerfTraceLayout;
    const perfTraceRootResult = obj4.perfTraceRoot(trace);
    let end;
    const tmp5 = require;
    if (perfTraceRootResult != null) {
      end = perfTraceRootResult.end;
    }
    if (null != end) {
      const result1 = end / 1000;
      const _HermesInternal = HermesInternal;
      str = "" + result1.toFixed(2) + "s";
    } else {
      str = "still running";
      const tmp5Result = tmp5(15720);
      if (tmp5Result.perfTraceInterrupted(trace)) {
        str = "interrupted";
      }
    }
    return str;
  }
}
export function perfTraceSummary(trace) {
  let length;
  if ("launch" === trace.category_set) {
    const spans = trace.spans;
    length = spans.filter((browserPhase) => !browserPhase.browserPhase).length;
  } else {
    length = trace.spans.length;
  }
  const formatClockTime = ConjureTimeFormat.formatClockTime;
  ConjureTimeFormat;
  const date = new Date(trace.started_at);
  let str = formatClockTime(date.toISOString());
  if (str == null) {
    str = "";
  }
  const items = [str, , ];
  let str2 = "s";
  if (1 === length) {
    str2 = "";
  }
  items[1] = "" + length + " " + "span" + str2;
  const formatSpanAttrs = ConjurePerfTraceLayout.formatSpanAttrs;
  ConjurePerfTraceLayout;
  const tmpResult2 = ConjurePerfTraceLayout;
  const perfTraceRootResult = tmpResult2.perfTraceRoot(trace);
  let attrs;
  if (perfTraceRootResult != null) {
    attrs = perfTraceRootResult.attrs;
  }
  items[2] = formatSpanAttrs(attrs);
  const found = items.filter((item) => "" !== item);
  return found.join(" \u00B7 ");
}
