// Module ID: 19908
// Function ID: 19909
// Name: ConjureNativeStatusStrip
// Dependencies: [32, 19, 17, 8005, 11529, 21, 5398, 575, 11537, 11528, 5926, 11532, 504, 11059, 15209, 4499, 5835, 19909, 7032, 1114, 19910, 6139, 2]
// Exports: default

// Module 19908 (ConjureNativeStatusStrip)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11059 */;
import AILoaderConstants from "AILoaderConstants" /* 11529 */;
import ConjureStatusLabels from "ConjureStatusLabels" /* 11537 */;
import useConjureRetryCountdownDefault from "useConjureRetryCountdown" /* 15209 */;
import ConjureUsageSheet from "ConjureUsageSheet" /* 19909 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
function ThinkingIndicator(line) {
  let closure_4;
  let first;
  let immediate;
  let paused;
  let retrying;
  let str;
  line = line.line;
  const rotating = line.rotating;
  ({ immediate, retrying, paused } = line);
  let children;
  react = undefined;
  let ref2;
  let ref;
  let closure_8;
  let closure_9;
  let tmp = closure_10();
  let obj = react;
  const tmp2 = children(react.useState(line), 2);
  children = tmp2[0];
  const tmp4 = tmp2[1];
  react = tmp4;
  const tmp5 = children(react.useState(retrying), 2);
  const first1 = tmp5[0];
  if (first1 !== retrying) {
    const tmp7 = tmp5[1](retrying);
  }
  if (!immediate) {
    immediate = retrying;
  }
  if (!immediate) {
    immediate = first1;
  }
  if (!immediate) {
    let tmp8 = line;
    let tmp9 = paused;
    const obj2 = line(paused[8]);
    immediate = obj2.isPublishLineSwitch(line, children);
  }
  if (immediate) {
    immediate = children !== line;
  }
  if (immediate) {
    tmp4(line);
  }
  obj.useRef(line);
  ref2 = obj.useRef(children);
  ref = obj.useRef(null);
  const items = [line];
  const effect = obj.useEffect(() => {
    ref.current = line;
  }, items);
  const items1 = [children];
  const effect1 = obj.useEffect(() => {
    ref2.current = current;
  }, items1);
  closure_8 = obj.useRef(rotating);
  closure_9 = obj.useRef(0);
  const items2 = [rotating];
  const effect2 = obj.useEffect(() => {
    closure_8.current = rotating;
    let isRecallingLineResult = !rotating;
    if (isRecallingLineResult) {
      const obj = ConjureStatusLabels;
      isRecallingLineResult = obj.isRecallingLine(ref2.current);
    }
    if (isRecallingLineResult) {
      closure_4(ref.current);
    }
  }, items2);
  const items3 = [paused];
  const effect3 = obj.useEffect(() => {
    let closure_1;
    let ref3;
    let ref4;
    function beat() {
      if (ref4.current) {
        let num = 0;
        const obj = line(paused[8]);
        const tmp8 = line;
        const tmp9 = paused;
        if (obj.isRecallingLine(ref2.current)) {
          num = tmp7.current + 1;
        }
        ref.current = num;
        const tmp8Result = tmp8(tmp9[8]);
        closure_1_4(tmp8Result.recallingLine(ref.current));
      } else if (ref.current !== ref2.current) {
        closure_1_4(tmp.current);
      } else {
        const current = ref3.current;
        if (current != null) {
          current.play();
        }
      }
    }
    const tmp = beat;
    if (!tmp) {
      let closure_0 = null;
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        beat();
        const interval = setInterval(beat, AI_LOADER_CYCLE_MS);
      }, line(paused[8]).INDICATOR_PASS_STAGGER_MS);
      return () => {
        clearTimeout(closure_1);
        if (null != closure_0) {
          const _clearInterval = clearInterval;
          clearInterval(closure_0);
        }
      };
    }
  }, items3);
  const obj3 = { style: tmp.indicator, children: null };
  let tmp18 = null;
  const tmp16 = closure_9;
  if (!paused) {
    tmp18 = closure_8(line(paused[9]).AILoader, { size: 10, color: "text-subtle" });
  }
  const items4 = [tmp18, ];
  const obj4 = { style: tmp.label, accessibilityElementsHidden: rotating || retrying, importantForAccessibility: str, children: null };
  if (rotating) {
    str = "no-hide-descendants";
  } else {
    str = "auto";
  }
  if (!retrying) {
    let tmp22Result;
    if (!paused) {
      const obj5 = { ref, text: children, variant: "body-xs/medium", color: "text-subtle", duration: line(paused[8]).INDICATOR_PASS_MS, delay: null };
      const AIShimmer = line(paused[11]).AIShimmer;
      tmp22Result = tmp22(AIShimmer, obj5);
    }
    obj4.children = tmp22Result;
    items4[1] = closure_8(ref, obj4);
    obj3.children = items4;
    return tmp16(ref, obj3);
  }
  tmp22Result = tmp22(line(paused[10]).Text, { variant: "body-xs/medium", color: "text-subtle", children });
}
let react = react_mod;
const View = react_native.View;
const AI_LOADER_CYCLE_MS = AILoaderConstants.AI_LOADER_CYCLE_MS;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { row: obj2, activity: obj3, live: { flexShrink: 1 }, indicator: obj4, label: { flexShrink: 1 }, chip: obj5 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, minHeight: nativeDefault.space.PX_4 + nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_16 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, alignSelf: "flex-start" };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, paddingVertical: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_10 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/agent_activity/native/ConjureNativeStatusStrip.tsx");

export default function ConjureNativeStatusStrip(projectId) {
  let activity;
  let compacting;
  let connFailed;
  let connLabel;
  let controlling;
  let items6;
  let onToggleThinking;
  let paused;
  let projectUsage;
  let remixStartedAt;
  let retry;
  let retrySpokenLineResult;
  let str2;
  let thinking;
  let thinkingOpen;
  let tmp10;
  let tmp21Result4;
  let tmp26;
  let turnStartedAt;
  projectId = projectId.projectId;
  ({ thinking, remixStartedAt, retry } = projectId);
  ({ turnStartedAt, compacting } = projectId);
  if (retry === undefined) {
    retry = null;
  }
  let flag = projectId.saving;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = projectId.recalling;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ activity, projectUsage, connLabel, controlling, thinkingOpen, paused, connFailed, onToggleThinking } = projectId);
  if (paused === undefined) {
    paused = false;
  }
  let tmp = closure_10();
  let obj = projectId(504);
  const items = [ConjurePublishStatusStore];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    let publishing;
    if (publishStatus != null) {
      publishing = publishStatus.publishing;
    }
    return true === publishing;
  }, items1);
  let obj2 = projectId(504);
  const items2 = [ConjurePublishStatusStore];
  const items3 = [projectId];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    const isConjurePublishAdding = ConjurePublishTypes.isConjurePublishAdding;
    ConjurePublishTypes;
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    return isConjurePublishAdding(publishStatus, ConjurePublishStatusStore.getPublishAdds(projectId));
  }, items3);
  if (remixStartedAt == null) {
    let tmp7;
    if (thinking) {
      tmp7 = turnStartedAt;
    }
    remixStartedAt = tmp7;
  }
  const obj3 = { activity, compacting, retry, saving: flag, remixing: null != remixStartedAt, recalling: flag2, controlling, publishPending: tmp10, publishing: stateFromStores, publishAdds: stateFromStores1 };
  tmp10 = stateFromStores;
  const thinkingLabel = projectId(11537).thinkingLabel;
  projectId(11537);
  if (stateFromStores) {
    tmp10 = tmp8;
  }
  const thinkingLabelResult = thinkingLabel(obj3);
  const tmp13 = useConjureRetryCountdownDefault(retry);
  const tmp2Result4 = projectId(11537);
  const thinkingLabelTextResult = tmp2Result4.thinkingLabelText(thinkingLabelResult, retry, tmp13);
  const first = tmp2(11537).RECALLING_LINES[0];
  let runesUsedLabelsResult = null;
  const rOmyii = _modDef4499.rOmyii;
  if (null != projectUsage) {
    const tmp2Result5 = projectId(11537);
    runesUsedLabelsResult = tmp2Result5.runesUsedLabels(projectUsage);
  }
  let tmp17 = null != activity && "" !== activity.text;
  if (thinking) {
    if (!tmp17) {
      tmp17 = thinkingOpen;
    }
    thinking = tmp17;
  }
  [][0] = projectId;
  const obj4 = { style: tmp.row, children: null };
  const obj5 = { style: tmp.activity, children: null };
  const obj6 = { style: tmp.live, accessibilityRole: "none", accessibilityLiveRegion: "polite", children: null };
  if (!(thinking || null != remixStartedAt || flag)) {
    if (!flag2) {
      if (!controlling) {
        tmp21Result4 = null;
      }
      obj6.children = tmp21Result4;
      const items4 = [closure_8(View, obj6), ];
      let tmp21Result = null;
      if (null != remixStartedAt) {
        tmp21Result = null;
        if (!paused) {
          const obj7 = { startedAt: remixStartedAt, variant: "body-xs/medium" };
          tmp21Result = tmp21(tmp12(19910), obj7);
        }
      }
      items4[1] = tmp21Result;
      obj5.children = items4;
      const items5 = [closure_9(View, obj5), , ];
      let tmp21Result3 = null;
      if (null != connLabel) {
        let str3 = "text-muted";
        const Text = tmp2(5926).Text;
        if (connFailed) {
          str3 = "text-feedback-critical";
        }
        const obj8 = { variant: "body-xs/medium", color: str3, children: connLabel };
        tmp21Result3 = tmp21(Text, obj8);
      }
      items5[1] = tmp21Result3;
      let tmp19Result = null;
      if (null != runesUsedLabelsResult) {
        const obj9 = { accessibilityRole: "button", accessibilityLabel: runesUsedLabelsResult.aria, hitSlop: 8, style: tmp.chip, onPress: tmp18, children: items6 };
        const PressableOpacity2 = tmp2(7032).PressableOpacity;
        const obj10 = { variant: "body-xs/medium", color: "text-muted", children: runesUsedLabelsResult.text };
        items6 = [closure_8(projectId(5926).Text, obj10), ];
        const obj11 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED };
        const CircleInformationIcon = tmp2(6139).CircleInformationIcon;
        items6[1] = closure_8(CircleInformationIcon, obj11);
        tmp19Result = tmp19(PressableOpacity2, obj9);
      }
      items5[2] = tmp19Result;
      obj4.children = items5;
      return closure_9(View, obj4);
    }
  }
  let tmp24 = thinking;
  const PressableOpacity = tmp2(7032).PressableOpacity;
  if (!thinking) {
    tmp24 = tmp23;
  }
  if (!tmp24) {
    tmp24 = tmp25;
  }
  const obj12 = { accessible: tmp24, accessibilityRole: str2, accessibilityState: tmp26, accessibilityLabel: null, accessibilityHint: null, hitSlop: 8, disabled: null, onPress: null, children: null };
  str2 = undefined;
  if (thinking) {
    str2 = "button";
  }
  tmp26 = undefined;
  if (thinking) {
    tmp26 = { expanded: thinkingOpen };
    const obj13 = { expanded: thinkingOpen };
  }
  if (thinkingLabelResult === rOmyii) {
    if (null != retry) {
      const tmp2Result6 = projectId(11537);
      retrySpokenLineResult = tmp2Result6.retrySpokenLine(retry);
    }
    obj12.accessibilityLabel = retrySpokenLineResult;
    let stringResult;
    if (thinking) {
      const intl = tmp2(1114).intl;
      stringResult = intl.string(tmp12(4499)["0Kemnh"]);
    }
    obj12.accessibilityHint = stringResult;
    obj12.disabled = !thinking;
    obj12.onPress = onToggleThinking;
    const obj14 = { line: thinkingLabelTextResult, rotating: thinkingLabelResult === first, immediate: flag, retrying: thinkingLabelResult === rOmyii, paused };
    obj12.children = closure_8(ThinkingIndicator, obj14);
    tmp21Result4 = tmp21(PressableOpacity, obj12);
  }
  if (thinking) {
    retrySpokenLineResult = thinkingLabelTextResult;
  }
};
