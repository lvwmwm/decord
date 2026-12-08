// Module ID: 19349
// Function ID: 19350
// Name: ConjurePerfTraceAgentCategories
// Dependencies: [19344, 2]

// Module 19349 (ConjurePerfTraceAgentCategories)
import ConjurePerfTraceFormat from "ConjurePerfTraceFormat" /* 19344 */;
import size from "module_2" /* 2 */;

let items;
function numberAttr(attrs, cache_read) {
  attrs = attrs.attrs;
  let tmp;
  if (attrs != null) {
    tmp = attrs[cache_read];
  }
  let num = 0;
  if (typeof tmp === "number") {
    num = tmp;
  }
  return num;
}
function serviceOf(nextResult) {
  let name2;
  const name = nextResult.name;
  const searchResult = name.search(/[.:]/);
  if (-1 === searchResult) {
    name2 = nextResult.name;
  } else {
    const name1 = nextResult.name;
    name2 = name1.slice(0, searchResult);
  }
  return name2;
}
function traceModelUsage(arg0) {
  const obj = { calls: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, costUsd: 0 };
  const iter = arg0.spans[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if ("model" === serviceOf(nextResult)) {
      obj.calls = obj.calls + 1;
      obj.input = obj.input + numberAttr(tmp2, "in");
      obj.output = obj.output + numberAttr(tmp2, "out");
      obj.cacheRead = obj.cacheRead + numberAttr(tmp2, "cache_read");
      obj.cacheWrite = obj.cacheWrite + numberAttr(tmp2, "cache_write");
      obj.costUsd = obj.costUsd + numberAttr(tmp2, "cost_usd");
    }
    continue;
  }
  return obj;
}
let closure_2 = { op: "op", ws: "op", turn: "op", alarm: "op", side_chat: "op", session: "op", step: "op", model: "model", version_note: "model", tool: "tool", mcp: "tool", sandbox: "sandbox", worktree: "worktree", build: "build", deps: "build", api: "platform", state: "platform", publish: "platform", preview: "platform", healthcheck: "platform", usage: "platform", live: "platform", replay: "platform", launch: "op", request: "platform", template: "setup", workspace: "setup", declarations: "setup", manifest: "setup", storage: "setup", conversation: "setup", runtime: "setup", attachments: "setup", upstream: "setup", remix: "setup", repo: "setup" };
let obj = {
  categories: items,
  categorize(arg0, arg1) {
    let str = closure_2[arg1];
    if (str == null) {
      str = "other";
    }
    return str;
  },
  summary: function modelSummary(arr) {
    const f142950 = (acc, item) => acc + f136547(item);
    const mapped = arr.map(traceModelUsage);
    const f136542 = (calls) => calls.calls;
    const reduced = mapped.reduce(f142950, 0);
    const f136543 = (input) => input.input;
    const f136544 = (output) => output.output;
    const reduced1 = mapped.reduce(f142950, 0);
    const f136545 = (cacheRead) => cacheRead.cacheRead;
    const reduced2 = mapped.reduce(f142950, 0);
    const f136546 = (cacheWrite) => cacheWrite.cacheWrite;
    const reduced3 = mapped.reduce(f142950, 0);
    const f136547 = (costUsd) => costUsd.costUsd;
    const reduced4 = mapped.reduce(f142950, 0);
    let joined = null;
    if (0 !== reduced) {
      const items = [, , , , , ];
      const obj = ConjurePerfTraceFormat;
      items[0] = obj.formatSpanCount(reduced, "model call");
      const _HermesInternal = HermesInternal;
      const obj2 = ConjurePerfTraceFormat;
      items[1] = "" + obj2.formatTokens(reduced1) + " in";
      const _HermesInternal2 = HermesInternal;
      const obj3 = ConjurePerfTraceFormat;
      items[2] = "" + obj3.formatTokens(reduced2) + " out";
      const _HermesInternal3 = HermesInternal;
      const obj4 = ConjurePerfTraceFormat;
      items[3] = "" + obj4.formatTokens(reduced3) + " cache read";
      const _HermesInternal4 = HermesInternal;
      const obj5 = ConjurePerfTraceFormat;
      items[4] = "" + obj5.formatTokens(reduced4) + " cache write";
      const obj6 = ConjurePerfTraceFormat;
      items[5] = obj6.formatUsd(tmp6);
      joined = items.join(" \u00B7 ");
    }
    return joined;
  }
};
items = [{ id: "op", label: "Operation" }, { id: "model", label: "Model" }, { id: "tool", label: "Tool" }, { id: "setup", label: "Setup" }, { id: "worktree", label: "Git worktree" }, { id: "sandbox", label: "Sandbox" }, { id: "build", label: "Build" }, { id: "platform", label: "Platform" }, { id: "other", label: "Other" }];
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceAgentCategories.tsx");

export const AGENT_CATEGORY_SET = obj;
