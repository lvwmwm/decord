// Module ID: 19948
// Function ID: 19949
// Name: ConjurePerfTraceModal
// Dependencies: [19, 17, 8053, 21, 5398, 575, 19949, 7889, 11372, 5926, 8271, 19950, 19953, 1637, 19957, 15720, 1114, 4499, 5940, 504, 7051, 5974, 12839, 2]
// Exports: default

// Module 19948 (ConjurePerfTraceModal)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import NavigatorHeader from "NavigatorHeader" /* 7051 */;
import ChevronSmallRightIcon2 from "ChevronSmallRightIcon" /* 7889 */;
import ConjurePerfTraceStatsHeaderDefault from "ConjurePerfTraceStatsHeader" /* 19949 */;
import ConjurePerfTraceFormat from "ConjurePerfTraceFormat" /* 19950 */;
import ConjurePerfTraceStats from "ConjurePerfTraceStats" /* 19953 */;
import useConjurePerfTraceTreeDefault from "useConjurePerfTraceTree" /* 19957 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ConjureDebugStore from "ConjureDebugStore" /* 8053 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, label;

let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
let size;
function WaterfallRow(node) {
  let ChevronSmallDownIcon;
  let Text;
  let closure_4;
  let collapsed;
  let extent;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let obj14;
  let obj18;
  let obj3;
  let obj7;
  let perfNodeSectionsResult;
  let running;
  let selected;
  let str;
  let tmp12Result;
  let tmp14;
  let tmp2Result;
  let tmp9;
  node = node.node;
  ({ extent, collapsed, selected } = node);
  ({ onSelect: dependencyMap, onToggle: react, onExpandSubtree: closure_4 } = node);
  let tmp = closure_11();
  const detail = tmp;
  let tmp2 = node;
  let tmp3 = dependencyMap;
  let obj = node(19949);
  const perfCategoryColors = obj.usePerfCategoryColors();
  if (collapsed) {
    ChevronSmallDownIcon = tmp2(7889).ChevronSmallRightIcon;
  } else {
    ChevronSmallDownIcon = tmp2(11372).ChevronSmallDownIcon;
  }
  if (node.failed) {
    running = tmp.failed;
  } else if (node.running) {
    running = tmp.running;
  } else {
    running = perfCategoryColors[node.colorSlot];
  }
  let items = [tmp.row, ];
  let obj2 = {
    style: items,
    onPress() {
      let key = null;
      const tmp = dependencyMap;
      if (!selected) {
        key = node.key;
      }
      return tmp(key);
    },
    onLongPress() {
      return closure_4(node.key);
    },
    accessibilityRole: "button",
    accessibilityState: obj3,
    children: items4
  };
  const tmp8 = selected && tmp.rowSelected;
  items[1] = tmp8;
  obj3 = { selected, expanded: tmp9 };
  tmp9 = undefined;
  if (node.children.length > 0) {
    tmp9 = !collapsed;
  }
  const obj4 = { style: items1, children: items2 };
  items1 = [tmp.rowTop, { paddingLeft: node.depth * selected(575).space.PX_12 }];
  ({ paddingLeft: node.depth * selected(575).space.PX_12 });
  if (node.children.length > 0) {
    const obj6 = {
      style: tmp.chevron,
      onPress() {
          return react(node.key);
        },
      accessibilityRole: "button",
      accessibilityLabel: str,
      children: closure_8(ChevronSmallDownIcon, obj7)
    };
    str = "Collapse";
    if (collapsed) {
      str = "Expand";
    }
    obj7 = { size: "xs", color: selected(575).colors.ICON_SUBTLE };
    tmp12Result = tmp12(tmp7, obj6);
    tmp14 = tmp12;
  } else {
    const obj8 = { style: tmp.chevron };
    tmp12Result = tmp12(tmp10, obj8);
    tmp14 = tmp12;
  }
  items2 = [tmp12Result, , , , , , , ];
  let tmp14Result = null;
  if (node.descendants > 0) {
    const obj9 = { variant: "body-xs/normal", color: "text-muted", children: node.descendants };
    tmp14Result = tmp14(tmp2(5926).Text, obj9);
  }
  items2[1] = tmp14Result;
  const obj10 = { style: items3 };
  items3 = [tmp.swatch, perfCategoryColors[node.colorSlot]];
  items2[2] = tmp14(closure_6, obj10);
  const obj11 = { variant: "body-xs/semibold", color: "text-strong", children: node.service };
  items2[3] = tmp14(tmp2(5926).Text, obj11);
  const obj12 = { variant: "body-xs/normal", color: "text-default", style: tmp.operation, lineClamp: 1, children: node.operation };
  items2[4] = tmp14(tmp2(5926).Text, obj12);
  let tmp14Result4 = null;
  if (node.count > 1) {
    const obj13 = { style: tmp.badge, children: tmp14(Text, obj14) };
    const _HermesInternal = HermesInternal;
    obj14 = { variant: "footnote/semibold", color: "text-default", children: "\u00D7" + node.count };
    Text = tmp2(5926).Text;
    tmp14Result4 = tmp14(tmp10, obj13);
  }
  items2[5] = tmp14Result4;
  let tmp14Result5 = null;
  if (node.failed) {
    const obj15 = { size: "xs", color: selected(575).colors.STATUS_DANGER };
    const WarningIcon = tmp2(8271).WarningIcon;
    tmp14Result5 = tmp14(WarningIcon, obj15);
  }
  items2[6] = tmp14Result5;
  const obj16 = { variant: "body-xs/normal", color: "text-muted", children: tmp2Result.perfNodeDuration(node) };
  const Text2 = tmp2(5926).Text;
  tmp2Result = tmp2(19950);
  items2[7] = tmp14(Text2, obj16);
  items4 = [tmp6(closure_6, obj4), , ];
  const obj17 = { style: tmp.track, children: tmp14(closure_6, obj18) };
  obj18 = { style: items5 };
  items5 = [tmp.bar, running, ];
  const obj19 = { left: `${node.start / extent * 100}%`, width: `${(node.end - node.start) / extent * 100}%` };
  items5[2] = obj19;
  items4[1] = tmp14(closure_6, obj17);
  let tmp14Result6 = null;
  if (selected) {
    const obj20 = {
      style: items6,
      children: perfNodeSectionsResult.map((item) => {
          let items;
          let rows;
          let title;
          ({ title, rows } = item);
          let obj = { style: detail.detail, children: items };
          let tmp3 = null;
          let tmp = React4;
          let tmp2 = metroRequire;
          if (null != title) {
            let tmp4 = metroImportAll;
            let obj2 = { variant: "body-xs/semibold", color: "text-strong", children: title };
            tmp3 = metroImportAll(Text_Text.Text, obj2);
          }
          items = [
            tmp3,
            rows.map((label) => {
              let detailLine;
              let items;
              let tmp4;
              label = label.label;
              const value = label.value;
              const tmp = closure_2_9;
              const tmp2 = closure_2_6;
              if (label.block) {
                detailLine = tmp3.detailBlock;
                tmp4 = tmp3;
              } else {
                detailLine = tmp3.detailLine;
                tmp4 = tmp3;
              }
              const obj = { style: detailLine, children: items };
              items = [closure_2_8(node(dependencyMap[9]).Text, { variant: "body-xs/semibold", color: "text-muted", children: label }), ];
              const obj2 = { variant: "body-xs/normal", color: "text-default", style: tmp4.operation, selectable: true, children: value };
              items[1] = closure_2_8(node(dependencyMap[9]).Text, obj2);
              return tmp(tmp2, obj, label);
            })
          ];
          if (title == null) {
            title = "timing";
          }
          return tmp(tmp2, obj, title);
        })
    };
    items6 = [tmp.detail, ];
    items6[1] = { paddingLeft: node.depth * selected(575).space.PX_12 };
    const obj21 = { paddingLeft: node.depth * selected(575).space.PX_12 };
    const tmp2Result2 = tmp2(19950);
    perfNodeSectionsResult = tmp2Result2.perfNodeSections(node);
    tmp14Result6 = tmp14(tmp10, obj20);
  }
  items4[2] = tmp14Result6;
  return closure_9(closure_4, obj2);
}
function SmallerRow(row) {
  let ChevronSmallRightIcon;
  let closure_129_1;
  let extent;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let obj10;
  let obj12;
  let obj6;
  row = row.row;
  ({ extent, onReveal: closure_129_1 } = row);
  const tmp = closure_11();
  const obj = ConjurePerfTraceFormat;
  const perfSmallerLabelResult = obj.perfSmallerLabel(row);
  const obj2 = {
    style: tmp.row,
    onPress() {
      return closure_1_1(row.parentKey);
    },
    accessibilityRole: "button",
    accessibilityLabel: perfSmallerLabelResult,
    children: items3
  };
  const obj3 = { style: items, children: items1 };
  items = [tmp.rowTop, { paddingLeft: row.depth * nativeDefault.space.PX_12 }];
  const obj5 = { style: tmp.chevron, children: metroImportAll(ChevronSmallRightIcon, obj6) };
  obj6 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE };
  ({ paddingLeft: row.depth * nativeDefault.space.PX_12 });
  ChevronSmallRightIcon = ChevronSmallRightIcon2.ChevronSmallRightIcon;
  items1 = [metroImportAll(metroRequire, obj5), , , ];
  const obj7 = { style: items2 };
  items2 = [, ];
  ({ swatch: arr3[0], smaller: arr3[1] } = tmp);
  items1[1] = metroImportAll(metroRequire, obj7);
  const obj8 = { variant: "body-xs/normal", color: "text-muted", style: tmp.operation, lineClamp: 1, children: perfSmallerLabelResult };
  items1[2] = metroImportAll(Text_Text.Text, obj8);
  const obj9 = { variant: "body-xs/normal", color: "text-muted", children: obj10.formatPerfMs(row.totalMs) };
  const Text = Text_Text.Text;
  obj10 = ConjurePerfTraceFormat;
  items1[3] = metroImportAll(Text, obj9);
  items3 = [React4(metroRequire, obj3), ];
  const obj11 = { style: tmp.smallerTrack, children: metroImportAll(metroRequire, obj12) };
  obj12 = { style: items4 };
  items4 = [, , ];
  ({ bar: arr5[0], smaller: arr5[1] } = tmp);
  const obj13 = { left: `${row.start / extent * 100}%`, width: `${(row.end - row.start) / extent * 100}%` };
  items4[2] = obj13;
  items3[1] = metroImportAll(metroRequire, obj11);
  return React4(React3, obj2);
}
function TraceStats(trace) {
  trace = trace.trace;
  const items = [trace];
  const stats = react.useMemo(() => {
    const obj = ConjurePerfTraceStats;
    return obj.perfTraceStats(trace);
  }, items);
  return closure_8(ConjurePerfTraceStatsHeaderDefault, { stats });
}
function Waterfall(trace) {
  let closure_0;
  let extent;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items;
  let items1;
  let items2;
  let items3;
  let obj10;
  let obj12;
  let obj6;
  let obj8;
  let rows;
  trace = trace.trace;
  const tmp = closure_11();
  const bottom = useSafeAreaInsetsDefault().bottom;
  const tmp4 = useConjurePerfTraceTreeDefault(trace);
  _require = tmp4;
  let tmp5 = _require;
  let obj = require("ConjurePerfTraceLayout");
  importDefault = obj.perfTraceExtent(trace);
  const obj2 = { contentContainerStyle: items, children: items2 };
  items = [tmp.content, ];
  let obj3 = { paddingBottom: nativeDefault.space.PX_16 + bottom };
  items[1] = obj3;
  const obj4 = { style: tmp.section, children: items1 };
  const obj5 = { variant: "body-md/semibold", color: "text-strong", children: obj6.perfTraceDuration(trace) };
  const Text = require("Text/Text").Text;
  obj6 = require("ConjurePerfTraceFormat");
  items1 = [closure_8(Text, obj5), , , ];
  const obj7 = { variant: "body-sm/normal", color: "text-muted", children: obj8.perfTraceSummary(trace) };
  const Text2 = require("Text/Text").Text;
  obj8 = require("ConjurePerfTraceFormat");
  items1[1] = closure_8(Text2, obj7);
  let tmp9Result = null;
  const tmp7 = closure_5;
  if (null != trace.started_by) {
    const obj9 = { variant: "body-sm/normal", color: "text-muted", children: intl.formatToPlainString(_modDef4499.qrxxEn, obj10) };
    const Text3 = tmp5(5926).Text;
    intl = tmp5(1114).intl;
    obj10 = { name: trace.started_by.trace_name };
    tmp9Result = tmp9(Text3, obj9);
  }
  items1[2] = tmp9Result;
  let tmp9Result2 = null;
  if (0 !== trace.dropped) {
    const obj11 = { variant: "body-sm/normal", color: "text-feedback-warning", children: intl2.formatToPlainString(_modDef4499.k816xe, obj12) };
    const Text4 = tmp5(5926).Text;
    intl2 = tmp5(1114).intl;
    obj12 = { count: trace.dropped };
    tmp9Result2 = tmp9(Text4, obj11);
  }
  items1[3] = tmp9Result2;
  items2 = [tmp6(tmp8, obj4), tmp9(TraceStats, { trace }), , , ];
  const obj13 = { style: tmp.toolbar, children: items3 };
  const obj14 = { size: "sm", variant: "secondary", text: intl3.string(_modDef4499["lXKLs/"]), onPress: tmp4.reset };
  const Button = tmp5(5940).Button;
  intl3 = tmp5(1114).intl;
  items3 = [tmp9(Button, obj14), , ];
  const obj15 = { size: "sm", variant: "secondary", text: intl4.string(_modDef4499["TcW+PW"]), onPress: tmp4.expandAll };
  const Button2 = tmp5(5940).Button;
  intl4 = tmp5(1114).intl;
  items3[1] = closure_8(Button2, obj15);
  const obj16 = { size: "sm", variant: "secondary", text: intl5.string(_modDef4499.gdNkw5), onPress: tmp4.collapseAll };
  const Button3 = tmp5(5940).Button;
  intl5 = tmp5(1114).intl;
  items3[2] = closure_8(Button3, obj16);
  items2[2] = closure_9(closure_6, obj13);
  const obj17 = { variant: "body-xs/normal", color: "text-muted", children: intl6.string(_modDef4499.hg7Htg) };
  const Text5 = tmp5(5926).Text;
  intl6 = tmp5(1114).intl;
  items2[3] = closure_8(Text5, obj17);
  const obj18 = {
    children: rows.map((kind) => {
      let collapsed;
      let tmp5;
      if ("node" === kind.kind) {
        const obj3 = { node: kind.node, extent, collapsed: collapsed.has(kind.key), selected: kind.key === closure_0.selectedKey, onSelect: null, onToggle: null, onExpandSubtree: null };
        collapsed = closure_0.collapsed;
        ({ select: obj2.onSelect, toggle: obj2.onToggle, expandSubtree: obj2.onExpandSubtree } = closure_0);
        tmp5 = metroImportAll(WaterfallRow, obj3, kind.key);
      } else {
        const obj = { row: kind, extent, onReveal: closure_0.reveal };
        tmp5 = metroImportAll(SmallerRow, obj, kind.key);
      }
      return tmp5;
    })
  };
  rows = tmp4.rows;
  items2[4] = closure_8(closure_6, obj18);
  return closure_9(tmp7, obj2);
}
function PerfTraceScreen(projectId) {
  let intl;
  let tmp6;
  projectId = projectId.projectId;
  const traceId = projectId.traceId;
  const items = [ConjureDebugStore];
  const items1 = [projectId, traceId];
  const obj = projectId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ConjureDebugStore.getTimingTrace(projectId, traceId), items1);
  if (null == stateFromStores) {
    const obj2 = { variant: "body-sm/normal", color: "text-muted", children: intl.string(traceId(4499).nUFNQz) };
    const Text = tmp(5926).Text;
    intl = tmp(1114).intl;
    tmp6 = closure_8(Text, obj2);
  } else {
    const obj3 = { trace: stateFromStores };
    tmp6 = closure_8(Waterfall, obj3);
  }
  return tmp6;
}
({ Pressable: closure_4, ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
const perf_trace = "perf_trace";
let createStyles = createStyles_mod;
let obj = { content: obj2, section: obj3, toolbar: obj4, row: obj5, rowSelected: obj6, rowTop: obj7, chevron: obj8, operation: { flex: 1 }, badge: obj9, swatch: size, track: { height: 6 }, bar: rect, detail: obj10, detailLine: obj11, detailBlock: obj12, failed: obj13, running: obj14, smaller: obj15, smallerTrack: { height: 3 } };
obj2 = { padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
obj5 = { paddingVertical: nativeDefault.space.PX_4, gap: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.xs };
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj8 = { width: nativeDefault.space.PX_16, alignItems: "center" };
obj9 = { paddingHorizontal: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
size = { width: 8, height: 8, borderRadius: nativeDefault.radii.xs };
rect = { position: "absolute", top: 0, bottom: 0, minWidth: 2, borderRadius: nativeDefault.radii.xs };
obj10 = { gap: nativeDefault.space.PX_4, paddingTop: nativeDefault.space.PX_4 };
obj11 = { flexDirection: "row", gap: nativeDefault.space.PX_8 };
obj12 = { gap: nativeDefault.space.PX_4 };
obj13 = { backgroundColor: nativeDefault.colors.STATUS_DANGER };
obj14 = { backgroundColor: nativeDefault.colors.STATUS_WARNING };
obj15 = { backgroundColor: nativeDefault.colors.ICON_MUTED };
let closure_11 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/native/ConjurePerfTraceModal.tsx");

export default function ConjurePerfTraceModal(projectId) {
  projectId = projectId.projectId;
  const traceId = projectId.traceId;
  let stateFromStores;
  let obj = projectId(stateFromStores[19]);
  const items = [ConjureDebugStore];
  const items1 = [projectId, traceId];
  stateFromStores = obj.useStateFromStores(items, () => {
    const timingTrace = ConjureDebugStore.getTimingTrace(projectId, traceId);
    let name;
    if (timingTrace != null) {
      name = timingTrace.name;
    }
    if (name == null) {
      const intl = intl7.intl;
      name = intl.string(_modDef4499.X5yRea);
    }
    return name;
  }, items1);
  const items2 = [projectId, stateFromStores, traceId];
  const memo = react.useMemo(() => {
    let obj3;
    let obj = {};
    const obj2 = {
      title: stateFromStores,
      headerLeft: obj3.getHeaderCloseButton(() => {
        const arr = traceId(stateFromStores[21]);
        return arr.pop();
      }),
      render() {
        const obj = { projectId, traceId };
        return closure_2_8(PerfTraceScreen, obj);
      }
    };
    obj[perf_trace] = obj2;
    obj3 = NavigatorHeader;
    return obj;
  }, items2);
  let obj2 = { initialRouteName: perf_trace, screens: memo };
  return closure_8(projectId(stateFromStores[22]).Modal, obj2);
};
