// Module ID: 19544
// Function ID: 19545
// Name: ConjureDebugAgentTab
// Dependencies: [19, 17, 21, 5244, 575, 19540, 1113, 4381, 19538, 7866, 19545, 5776, 5762, 19537, 19546, 19543, 2]
// Exports: default

// Module 19544 (ConjureDebugAgentTab)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl41 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureUsageTypes from "ConjureUsageTypes" /* 7866 */;
import ConjureDebugFormat from "ConjureDebugFormat" /* 19538 */;
import ConjureDebugPrimitives from "ConjureDebugPrimitives" /* 19540 */;
import useConjureDebugAgentStateDefault from "useConjureDebugAgentState" /* 19545 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let tmp9;
const Text_Text = tmp9(5762);
const components_Button_Button = tmp9(5776);
const ConjureDebugLabels = tmp9(19537);
const ConjureDebugAnalytics = tmp9(19543);
const ConjureDebugGitSection = tmp9(19546);
function roleRow(intl34, codegen) {
  let formatCount;
  let formatToPlainString;
  let formatToPlainString2;
  let obj2;
  let obj3;
  let obj4;
  let obj5;
  let obj6;
  let obj7;
  let yHJxuP;
  let yxj1Va;
  const obj = { label: intl34, value: formatToPlainString(yHJxuP, obj2), hint: formatToPlainString2(yxj1Va, obj4) };
  const DebugStatRow = ConjureDebugPrimitives.DebugStatRow;
  const intl = intl41.intl;
  formatToPlainString = intl.formatToPlainString;
  obj2 = { count: formatCount(obj3.runeCount(codegen)) };
  yHJxuP = _modDef4381.yHJxuP;
  formatCount = ConjureDebugFormat.formatCount;
  ConjureDebugFormat;
  obj3 = ConjureUsageTypes;
  const intl2 = intl41.intl;
  formatToPlainString2 = intl2.formatToPlainString;
  obj4 = { input: obj5.formatCount(codegen.input_tokens), output: obj6.formatCount(codegen.output_tokens), cacheRead: obj7.formatCount(codegen.cache_read_input_tokens) };
  yxj1Va = _modDef4381.yxj1Va;
  obj5 = ConjureDebugFormat;
  obj6 = ConjureDebugFormat;
  obj7 = ConjureDebugFormat;
  return React3(DebugStatRow, obj);
}
const View = react_native.View;
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { tab: obj2, forceCompaction: obj3 };
obj2 = { gap: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_8 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/debug/native/ConjureDebugAgentTab.tsx");

export default function ConjureDebugAgentTab(arg0) {
  let NCdUIh;
  let Vq3skS;
  let cache_hit_rate;
  let contextCeiling;
  let fetchState;
  let forceState;
  let formatCount;
  let formatCountResult;
  let formatCountResult1;
  let formatToPlainString2;
  let formatToPlainString3;
  let formatToPlainString4;
  let formatToPlainString5;
  let formatToPlainString6;
  let formatToPlainStringResult;
  let handleForceCompaction;
  let handleForceCompactionOverride;
  let handleRestartWorkspace;
  let intl;
  let intl10;
  let intl12;
  let intl14;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl2;
  let intl20;
  let intl22;
  let intl23;
  let intl24;
  let intl25;
  let intl27;
  let intl29;
  let intl3;
  let intl30;
  let intl31;
  let intl32;
  let intl38;
  let intl39;
  let intl4;
  let intl40;
  let intl5;
  let intl6;
  let intl9;
  let items10;
  let items3;
  let items5;
  let items6;
  let items7;
  let items9;
  let lastCompaction;
  let lastDecline;
  let lastTurn;
  let lifetime;
  let limits;
  let mapped;
  let obj16;
  let obj18;
  let obj40;
  let obj42;
  let obj5;
  let onRefresh;
  let projectId;
  let restartState;
  let round;
  let session;
  let status;
  let string;
  let tmp2Result;
  let tmp6Result5;
  let tmp8Result7;
  let tmp9Result24;
  let tmp9Result25;
  let tmp9Result29;
  let tmp9Result30;
  let tmp9Result31;
  let tmp9Result33;
  let tmp9Result34;
  let tmp9Result35;
  let tmp9Result36;
  let tmp9Result37;
  let tmp9Result38;
  let tmp9Result39;
  let tmp9Result40;
  let tmp9Result41;
  let tmp9Result42;
  let tmp9Result43;
  let tmp9Result44;
  let tmp9Result45;
  let tmp9Result46;
  let turnRunning;
  let turn_inflight;
  let v6ngCax;
  let yHJxuP;
  let yHJxuP2;
  ({ projectId, status } = arg0);
  ({ fetchState, onRefresh } = arg0);
  const tmp = closure_7();
  const tmp2 = importDefault;
  const tmp4 = useConjureDebugAgentStateDefault(projectId, status);
  ({ lastTurn, lastCompaction, lastDecline, forceState, restartState, lifetime, limits, session, contextCeiling } = tmp4);
  let tmp5 = null;
  ({ turnRunning, handleForceCompaction, handleForceCompactionOverride, handleRestartWorkspace } = tmp4);
  if (typeof forceState === "object") {
    tmp5 = forceState;
  }
  let obj = { style: tmp.tab, children: null };
  let generated_at;
  const DebugSnapshotToolbar = ConjureDebugPrimitives.DebugSnapshotToolbar;
  if (status != null) {
    generated_at = status.generated_at;
  }
  if (generated_at == null) {
    generated_at = null;
  }
  const items = [React3(DebugSnapshotToolbar, { generatedAt: generated_at, fetchState, onRefresh }), , , , , , ];
  const obj2 = { title: intl.string(_modDef4381.JghNal), children: tmp6Result5 };
  const DebugSection = ConjureDebugPrimitives.DebugSection;
  intl = intl41.intl;
  if (null == lifetime) {
    const obj3 = { children: intl3.string(_modDef4381.s0U5Fv) };
    const DebugNote = ConjureDebugPrimitives.DebugNote;
    intl3 = intl41.intl;
    tmp6Result5 = tmp8(DebugNote, obj3);
  } else {
    const obj4 = { label: intl32.string(_modDef4381["9nqym2"]), value: formatCount(tmp9Result24.runesFromUsd(lifetime.cost_usd)), hint: formatToPlainString6(NCdUIh, obj5) };
    const DebugStatRow14 = ConjureDebugPrimitives.DebugStatRow;
    intl32 = intl41.intl;
    formatCount = ConjureDebugFormat.formatCount;
    ConjureDebugFormat;
    tmp9Result24 = ConjureUsageTypes;
    const intl33 = intl41.intl;
    formatToPlainString6 = intl33.formatToPlainString;
    obj5 = { count: tmp9Result25.formatCount(lifetime.turns) };
    NCdUIh = _modDef4381.NCdUIh;
    tmp9Result25 = ConjureDebugFormat;
    const items1 = [React3(DebugStatRow14, obj4), , , , ];
    const intl34 = intl41.intl;
    items1[1] = roleRow(intl34.string(_modDef4381.xtxP0e), lifetime.orchestrator);
    const intl35 = intl41.intl;
    items1[2] = roleRow(intl35.string(_modDef4381["9Sj3SX"]), lifetime.codegen);
    const intl36 = intl41.intl;
    const stringResult = intl36.string(_modDef4381.ANCEo3);
    const tmp9Result26 = ConjureUsageTypes;
    items1[3] = roleRow(stringResult, tmp9Result26.usageOrEmpty(lifetime.compaction));
    let outcomes;
    const tmp37 = hasOwnProperty;
    if (status != null) {
      const agent = status.agent;
      if (agent != null) {
        outcomes = agent.outcomes;
      }
    }
    let tmp8Result6 = null;
    if (null != outcomes) {
      const _Object = Object;
      tmp8Result6 = null;
      if (Object.keys(status.agent.outcomes).length > 0) {
        const obj6 = { label: intl2.string(_modDef4381.SQHm7C), value: mapped.join(" \u00B7 ") };
        const DebugStatRow = ConjureDebugPrimitives.DebugStatRow;
        intl2 = intl41.intl;
        const _Object2 = Object;
        const entries = Object.entries(status.agent.outcomes);
        const sorted = entries.sort((arg0, arg1) => {
          let tmp;
          let tmp2;
          [, tmp] = arg0;
          [, tmp2] = arg1;
          return tmp2 - tmp;
        });
        mapped = sorted.map((item) => {
          let tmp;
          let tmp2;
          [tmp, tmp2] = item;
          const obj = ConjureDebugFormat;
          return "" + obj.formatCount(tmp2) + " " + tmp;
        });
        tmp8Result6 = tmp8(DebugStatRow, obj6);
      }
    }
    const obj7 = { children: items1 };
    items1[4] = tmp8Result6;
    tmp6Result5 = tmp6(tmp37, obj7);
  }
  items[1] = React3(DebugSection, obj2);
  const obj8 = { title: intl4.string(_modDef4381.dZHPE5), children: tmp8Result7 };
  const DebugSection2 = ConjureDebugPrimitives.DebugSection;
  intl4 = intl41.intl;
  if (null == lastTurn) {
    const obj9 = { children: intl5.string(_modDef4381.DfVjal) };
    const DebugNote2 = ConjureDebugPrimitives.DebugNote;
    intl5 = intl41.intl;
    tmp8Result7 = tmp8(DebugNote2, obj9);
  } else {
    const intl37 = intl41.intl;
    const items2 = [roleRow(intl37.string(_modDef4381["7X3i9d"]), lastTurn.total), ];
    const obj10 = { label: intl38.string(_modDef4381["8OUg09"]), value: "" + round(100 * cache_hit_rate) + "%" };
    const DebugStatRow15 = ConjureDebugPrimitives.DebugStatRow;
    intl38 = intl41.intl;
    cache_hit_rate = lastTurn.cache_hit_rate;
    const _Math = Math;
    round = Math.round;
    const tmp41 = hasOwnProperty;
    if (cache_hit_rate == null) {
      const tmp9Result27 = ConjureUsageTypes;
      cache_hit_rate = tmp9Result27.cacheHitRate(lastTurn.total);
    }
    const _HermesInternal = HermesInternal;
    const obj11 = { children: items2 };
    items2[1] = React3(DebugStatRow15, obj10);
    tmp8Result7 = tmp6(tmp41, obj11);
  }
  items[2] = React3(DebugSection2, obj8);
  const obj12 = { title: intl6.string(_modDef4381.NbRk9a), children: null };
  const DebugSection3 = ConjureDebugPrimitives.DebugSection;
  intl6 = intl41.intl;
  if (null != lastCompaction) {
    let tmp8Result11;
    let tmp6Result8;
    if (null != contextCeiling) {
      const obj13 = { children: items3 };
      const obj14 = { label: intl9.string(_modDef4381.Kw5wiQ), used: lastCompaction.tokensAfter, max: contextCeiling, formatValue: ConjureDebugFormat.formatCount };
      const DebugMeter = ConjureDebugPrimitives.DebugMeter;
      intl9 = intl41.intl;
      items3 = [React3(DebugMeter, obj14), ];
      const obj15 = { label: intl10.string(_modDef4381.mRbSns), value: "" + formatCountResult + " \u2192 " + tmp9Result29.formatCount(lastCompaction.tokensAfter), hint: formatToPlainString2(Vq3skS, obj16) };
      const DebugStatRow2 = ConjureDebugPrimitives.DebugStatRow;
      intl10 = intl41.intl;
      const tmp9Result28 = ConjureDebugFormat;
      const _HermesInternal2 = HermesInternal;
      formatCountResult = tmp9Result28.formatCount(lastCompaction.tokensBefore);
      tmp9Result29 = ConjureDebugFormat;
      const intl11 = intl41.intl;
      formatToPlainString2 = intl11.formatToPlainString;
      obj16 = { count: tmp9Result30.formatCount(lastCompaction.retainedMessages), time: tmp9Result31.formatObservedAt(lastCompaction.observedAt) };
      Vq3skS = _modDef4381.Vq3skS;
      tmp9Result30 = ConjureDebugFormat;
      tmp9Result31 = ConjureDebugFormat;
      items3[1] = React3(DebugStatRow2, obj15);
      tmp8Result11 = tmp6(hasOwnProperty, obj13);
    }
    const items4 = [tmp8Result11, , , , ];
    let tmp8Result8 = null;
    if (null != lastDecline) {
      const obj17 = { label: intl12.string(_modDef4381["4BX5KK"]), value: "" + formatCountResult1 + " / " + tmp9Result33.formatCount(lastDecline.threshold), critical: true, hint: formatToPlainString3(v6ngCax, obj18) };
      const DebugStatRow3 = ConjureDebugPrimitives.DebugStatRow;
      intl12 = intl41.intl;
      const tmp9Result32 = ConjureDebugFormat;
      const _HermesInternal3 = HermesInternal;
      formatCountResult1 = tmp9Result32.formatCount(lastDecline.projected);
      tmp9Result33 = ConjureDebugFormat;
      const intl13 = intl41.intl;
      formatToPlainString3 = intl13.formatToPlainString;
      obj18 = { time: tmp9Result34.formatObservedAt(lastDecline.observedAt) };
      v6ngCax = _modDef4381["6ngCax"];
      tmp9Result34 = ConjureDebugFormat;
      tmp8Result8 = tmp8(DebugStatRow3, obj17);
    }
    items4[1] = tmp8Result8;
    const obj19 = { style: tmp.forceCompaction, children: items5 };
    const obj20 = { variant: "secondary", size: "sm", text: intl14.string(_modDef4381["1EiJeb"]), disabled: "pending" === forceState, onPress: handleForceCompaction };
    const Button = components_Button_Button.Button;
    intl14 = intl41.intl;
    items5 = [React3(Button, obj20), , ];
    let str10 = "text-muted";
    const Text = Text_Text.Text;
    if (null != tmp5) {
      str10 = "text-muted";
      if ("compacted" !== tmp5.outcome) {
        str10 = "text-feedback-critical";
      }
    }
    const obj21 = { variant: "body-xs/normal", color: str10, children: tmp9Result35.forceCompactionStatus(forceState) };
    tmp9Result35 = ConjureDebugLabels;
    items5[1] = React3(Text, obj21);
    let pendingTurn;
    if (tmp5 != null) {
      pendingTurn = tmp5.pendingTurn;
    }
    let tmp6Result6 = null;
    if (true === pendingTurn) {
      const obj22 = { children: items6 };
      const obj23 = { variant: "critical-primary", size: "sm", text: intl39.string(_modDef4381.ZxG2AI), onPress: handleForceCompactionOverride };
      const Button3 = components_Button_Button.Button;
      intl39 = intl41.intl;
      items6 = [React3(Button3, obj23), ];
      const obj24 = { variant: "body-xs/normal", color: "text-muted", children: intl40.string(_modDef4381.V73vdN) };
      const Text3 = Text_Text.Text;
      intl40 = intl41.intl;
      items6[1] = React3(Text3, obj24);
      tmp6Result6 = tmp6(hasOwnProperty, obj22);
    }
    items5[2] = tmp6Result6;
    items4[2] = metroRequire(View, obj19);
    const obj25 = { style: tmp.forceCompaction, children: items7 };
    const obj26 = { variant: "secondary", size: "sm", text: intl15.string(_modDef4381["5qCjBu"]), loading: tmp27, disabled: tmp27, onPress: handleRestartWorkspace };
    const Button2 = components_Button_Button.Button;
    intl15 = intl41.intl;
    items7 = [React3(Button2, obj26), ];
    let str12 = "text-muted";
    const Text2 = Text_Text.Text;
    if (typeof restartState === "object") {
      str12 = "text-muted";
      if ("restarted" !== restartState.outcome) {
        str12 = "text-feedback-critical";
      }
    }
    const obj27 = { variant: "body-xs/normal", accessibilityLiveRegion: "polite", color: str12, children: tmp9Result36.sandboxRestartStatus(restartState) };
    tmp9Result36 = ConjureDebugLabels;
    items7[1] = React3(Text2, obj27);
    items4[3] = metroRequire(View, obj25);
    const obj28 = { projectId };
    items4[4] = React3(ConjureDebugGitSection.ConjureDebugRestartAgent, obj28);
    obj12.children = items4;
    items[3] = metroRequire(DebugSection3, obj12);
    const obj29 = { projectId };
    items[4] = React3(ConjureDebugGitSection.ConjureDebugGitSection, obj29);
    if (null != session) {
      const obj30 = { title: intl16.string(_modDef4381.EsSzCS), children: items9 };
      const DebugSection4 = ConjureDebugPrimitives.DebugSection;
      intl16 = intl41.intl;
      let tmp6Result7 = null;
      if (null != session) {
        const obj31 = { label: intl17.string(_modDef4381.CLXHAs), value: tmp9Result37.formatObservedAt(session.instance_since), hint: intl18.string(_modDef4381.UCwUEX) };
        const DebugStatRow4 = ConjureDebugPrimitives.DebugStatRow;
        intl17 = intl41.intl;
        tmp9Result37 = ConjureDebugFormat;
        intl18 = intl41.intl;
        const items8 = [React3(DebugStatRow4, obj31), , , ];
        const obj32 = { label: intl19.string(_modDef4381["8V8e1Z"]), value: tmp9Result38.formatCount(session.sockets) };
        const DebugStatRow5 = ConjureDebugPrimitives.DebugStatRow;
        intl19 = intl41.intl;
        tmp9Result38 = ConjureDebugFormat;
        items8[1] = React3(DebugStatRow5, obj32);
        const obj33 = { label: intl20.string(_modDef4381["4pBzYW"]), value: string(turn_inflight ? tmp2Result.Wv025I : tmp2Result["7/lsFY"]) };
        const DebugStatRow6 = ConjureDebugPrimitives.DebugStatRow;
        intl20 = intl41.intl;
        const intl21 = intl41.intl;
        string = intl21.string;
        turn_inflight = session.turn_inflight;
        tmp2Result = _modDef4381;
        items8[2] = React3(DebugStatRow6, obj33);
        let tmp8Result9 = null;
        const tmp31 = hasOwnProperty;
        if (session.queued_messages > 0) {
          const obj34 = { label: intl22.string(_modDef4381["3oUYnv"]), value: tmp9Result39.formatCount(session.queued_messages) };
          const DebugStatRow7 = ConjureDebugPrimitives.DebugStatRow;
          intl22 = intl41.intl;
          tmp9Result39 = ConjureDebugFormat;
          tmp8Result9 = tmp8(DebugStatRow7, obj34);
        }
        const obj35 = { children: items8 };
        items8[3] = tmp8Result9;
        tmp6Result7 = tmp6(tmp31, obj35);
      }
      items9 = [tmp6Result7, ];
      let analytics;
      if (status != null) {
        analytics = status.analytics;
      }
      let tmp8Result10 = null;
      if (null != analytics) {
        const obj36 = { analytics: status.analytics };
        tmp8Result10 = tmp8(ConjureDebugAnalytics.ConjureDebugAgentAnalyticsRows, obj36);
      }
      items9[1] = tmp8Result10;
      tmp6Result8 = tmp6(DebugSection4, obj30);
    } else {
      let analytics1;
      if (status != null) {
        analytics1 = status.analytics;
      }
      tmp6Result8 = null;
    }
    items[5] = tmp6Result8;
    let tmp6Result9 = null;
    if (null != limits) {
      const obj37 = { title: intl23.string(_modDef4381["LEIhp/"]), children: items10 };
      const DebugSection5 = ConjureDebugPrimitives.DebugSection;
      intl23 = intl41.intl;
      const obj38 = { label: intl24.string(_modDef4381.IlDBN3), value: tmp9Result40.formatCount(limits.max_subagent_iterations) };
      const DebugStatRow8 = ConjureDebugPrimitives.DebugStatRow;
      intl24 = intl41.intl;
      tmp9Result40 = ConjureDebugFormat;
      items10 = [React3(DebugStatRow8, obj38), , , , , ];
      const obj39 = { label: intl25.string(_modDef4381["ZdzKR+"]), value: formatToPlainString4(yHJxuP, obj40) };
      const DebugStatRow9 = ConjureDebugPrimitives.DebugStatRow;
      intl25 = intl41.intl;
      const intl26 = intl41.intl;
      formatToPlainString4 = intl26.formatToPlainString;
      obj40 = { count: tmp9Result41.formatCount(limits.context_window_tokens) };
      yHJxuP = _modDef4381.yHJxuP;
      tmp9Result41 = ConjureDebugFormat;
      items10[1] = React3(DebugStatRow9, obj39);
      const obj41 = { label: intl27.string(_modDef4381.cIhN2W), value: formatToPlainString5(yHJxuP2, obj42) };
      const DebugStatRow10 = ConjureDebugPrimitives.DebugStatRow;
      intl27 = intl41.intl;
      const intl28 = intl41.intl;
      formatToPlainString5 = intl28.formatToPlainString;
      obj42 = { count: tmp9Result42.formatCount(limits.per_turn_max_output_tokens) };
      yHJxuP2 = _modDef4381.yHJxuP;
      tmp9Result42 = ConjureDebugFormat;
      items10[2] = React3(DebugStatRow10, obj41);
      const obj43 = { label: intl29.string(_modDef4381["+fOn/q"]), value: tmp9Result43.formatCount(limits.max_user_message_chars) };
      const DebugStatRow11 = ConjureDebugPrimitives.DebugStatRow;
      intl29 = intl41.intl;
      tmp9Result43 = ConjureDebugFormat;
      items10[3] = React3(DebugStatRow11, obj43);
      const obj44 = { label: intl30.string(_modDef4381.kIHga0), value: tmp9Result44.formatCount(limits.max_build_attempts) };
      const DebugStatRow12 = ConjureDebugPrimitives.DebugStatRow;
      intl30 = intl41.intl;
      tmp9Result44 = ConjureDebugFormat;
      items10[4] = React3(DebugStatRow12, obj44);
      const obj45 = { label: intl31.string(_modDef4381.Iw03yW), value: tmp9Result45.formatCount(limits.max_session_attempts) };
      const DebugStatRow13 = ConjureDebugPrimitives.DebugStatRow;
      intl31 = intl41.intl;
      tmp9Result45 = ConjureDebugFormat;
      items10[5] = React3(DebugStatRow13, obj45);
      tmp6Result9 = tmp6(DebugSection5, obj37);
    }
    items[6] = tmp6Result9;
    obj.children = items;
    return metroRequire(View, obj);
  }
  const DebugNote3 = ConjureDebugPrimitives.DebugNote;
  if (null != contextCeiling) {
    const intl8 = intl41.intl;
    const formatToPlainString = intl8.formatToPlainString;
    const obj46 = { ceiling: tmp9Result46.formatCount(contextCeiling) };
    const GMLCNv = _modDef4381.GMLCNv;
    tmp9Result46 = ConjureDebugFormat;
    formatToPlainStringResult = formatToPlainString(GMLCNv, obj46);
  } else {
    const intl7 = intl41.intl;
    formatToPlainStringResult = intl7.string(_modDef4381.s0U5Fv);
  }
  tmp8Result11 = tmp8(DebugNote3, { children: formatToPlainStringResult });
};
