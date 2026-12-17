// Module ID: 19640
// Function ID: 19641
// Name: ConjureNativeStatusStrip
// Dependencies: [32, 19, 17, 7912, 15618, 21, 5315, 575, 19432, 15617, 5846, 15621, 504, 10941, 19430, 4454, 5755, 19641, 19642, 6951, 1114, 19643, 6059, 2]
// Exports: default

// Module 19640 (ConjureNativeStatusStrip)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5755 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10941 */;
import AILoaderConstants from "AILoaderConstants" /* 15618 */;
import useConjureRetryCountdownDefault from "useConjureRetryCountdown" /* 19430 */;
import ConjureStatusLabels from "ConjureStatusLabels" /* 19432 */;
import ConjureUsageSheet from "ConjureUsageSheet" /* 19641 */;
import ConjureQueuedSheet from "ConjureQueuedSheet" /* 19642 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7912 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

const ConjureUsageSheetDefault = ConjureUsageSheet;

let c9;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
function ThinkingIndicator(line) {
  let closure_3;
  let first;
  let immediate;
  let items3;
  let retrying;
  let str;
  let text;
  let tmp18Result;
  let tmp4;
  line = line.line;
  const rotating = line.rotating;
  ({ immediate, retrying } = line);
  text = undefined;
  react = undefined;
  let ref2;
  let ref;
  let closure_7;
  let closure_8;
  const tmp = closure_10();
  let obj = react;
  [text, tmp4] = react.useState(line);
  _slicedToArray = tmp4;
  const tmp5 = _slicedToArray(react.useState(retrying), 2);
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
    let tmp9 = text;
    const obj2 = line(text[8]);
    immediate = obj2.isPublishLineSwitch(line, text);
  }
  if (immediate) {
    immediate = text !== line;
  }
  if (immediate) {
    tmp4(line);
  }
  react = obj.useRef(line);
  ref2 = obj.useRef(text);
  ref = obj.useRef(null);
  const items = [line];
  const effect = obj.useEffect(() => {
    ref.current = line;
  }, items);
  const items1 = [text];
  const effect1 = obj.useEffect(() => {
    ref2.current = current;
  }, items1);
  closure_7 = obj.useRef(rotating);
  closure_8 = obj.useRef(0);
  const items2 = [rotating];
  const effect2 = obj.useEffect(() => {
    closure_7.current = rotating;
    let isRecallingLineResult = !rotating;
    if (isRecallingLineResult) {
      const obj = ConjureStatusLabels;
      isRecallingLineResult = obj.isRecallingLine(ref2.current);
    }
    if (isRecallingLineResult) {
      closure_3(ref.current);
    }
  }, items2);
  const effect3 = obj.useEffect(() => {
    let closure_2;
    let ref3;
    let ref4;
    function beat() {
      if (ref4.current) {
        let num = 0;
        const obj = line(first[8]);
        const tmp8 = line;
        const tmp9 = first;
        if (obj.isRecallingLine(ref2.current)) {
          num = tmp7.current + 1;
        }
        ref.current = num;
        const tmp8Result = tmp8(tmp9[8]);
        closure_1_3(tmp8Result.recallingLine(ref.current));
      } else if (ref.current !== ref2.current) {
        closure_1_3(tmp.current);
      } else {
        const current = ref3.current;
        if (current != null) {
          current.play();
        }
      }
    }
    let closure_0 = null;
    const timeout = setTimeout(() => {
      beat();
      const interval = setInterval(beat, AI_LOADER_CYCLE_MS);
    }, line(first[8]).INDICATOR_PASS_STAGGER_MS);
    return () => {
      clearTimeout(closure_2);
      if (null != closure_0) {
        const _clearInterval = clearInterval;
        clearInterval(closure_0);
      }
    };
  }, []);
  const obj3 = { style: tmp.indicator, children: items3 };
  items3 = [closure_8(line(text[9]).AILoader, { size: 10, color: "text-subtle" }), ];
  const obj4 = { style: tmp.label, accessibilityElementsHidden: rotating || retrying, importantForAccessibility: str, children: tmp18Result };
  const tmp16 = closure_9;
  if (rotating) {
    str = "no-hide-descendants";
  } else {
    str = "auto";
  }
  if (retrying) {
    const obj5 = { variant: "body-xs/medium", color: "text-subtle", children: text };
    tmp18Result = tmp18(tmp19(tmp20[10]).Text, obj5);
  } else {
    const obj6 = { ref, text, variant: "body-xs/medium", color: "text-subtle", duration: line(text[8]).INDICATOR_PASS_MS, delay: null };
    const AIShimmer = tmp19(tmp20[11]).AIShimmer;
    tmp18Result = tmp18(AIShimmer, obj6);
  }
  items3[1] = closure_8(ref2, obj4);
  return tmp16(ref2, obj3);
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
const AI_LOADER_CYCLE_MS = AILoaderConstants.AI_LOADER_CYCLE_MS;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { row: obj2, activity: obj3, live: { flexShrink: 1 }, indicator: obj4, label: { flexShrink: 1 }, chip: obj5, queuedChip: { flexShrink: 1, minWidth: 0 }, queuedPreview: { flexShrink: 1 } };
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
  let intl2;
  let items7;
  let items8;
  let items9;
  let obj11;
  let onToggleThinking;
  let projectUsage;
  let queuedCount;
  let remixStartedAt;
  let retry;
  let retrySpokenLineResult;
  let str2;
  let thinking;
  let thinkingOpen;
  let tmp10;
  let tmp22Result6;
  let tmp27;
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
  ({ activity, projectUsage, connLabel, controlling, thinkingOpen, queuedCount, connFailed, onToggleThinking } = projectId);
  if (queuedCount === undefined) {
    queuedCount = 0;
  }
  const queuedPreview = projectId.queuedPreview;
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
  const thinkingLabel = projectId(19432).thinkingLabel;
  projectId(19432);
  if (stateFromStores) {
    tmp10 = tmp8;
  }
  const thinkingLabelResult = thinkingLabel(obj3);
  const tmp13 = useConjureRetryCountdownDefault(retry);
  const tmp2Result4 = projectId(19432);
  const thinkingLabelTextResult = tmp2Result4.thinkingLabelText(thinkingLabelResult, retry, tmp13);
  const first = tmp2(19432).RECALLING_LINES[0];
  let runesUsedLabelsResult = null;
  const rOmyii = _modDef4454.rOmyii;
  if (null != projectUsage) {
    const tmp2Result5 = projectId(19432);
    runesUsedLabelsResult = tmp2Result5.runesUsedLabels(projectUsage);
  }
  let tmp17 = null != activity && "" !== activity.text;
  if (thinking) {
    if (!tmp17) {
      tmp17 = thinkingOpen;
    }
    thinking = tmp17;
  }
  const items4 = [projectId];
  [][0] = projectId;
  const callback = react.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: metroImportAll(ConjureUsageSheetDefault, obj2), key: ConjureUsageSheet.CONJURE_USAGE_SHEET_KEY };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items4);
  const obj4 = { style: tmp.row, children: null };
  const obj5 = { style: tmp.activity, children: null };
  const obj6 = { style: tmp.live, accessibilityRole: "none", accessibilityLiveRegion: "polite", children: null };
  if (!(thinking || null != remixStartedAt || flag)) {
    if (!flag2) {
      if (!controlling) {
        tmp22Result6 = null;
      }
      obj6.children = tmp22Result6;
      const items5 = [closure_8(View, obj6), ];
      let tmp22Result = null;
      if (null != remixStartedAt) {
        const obj7 = { startedAt: remixStartedAt, variant: "body-xs/medium" };
        tmp22Result = tmp22(tmp12(19643), obj7);
      }
      items5[1] = tmp22Result;
      obj5.children = items5;
      const items6 = [closure_9(View, obj5), , , ];
      let tmp22Result4 = null;
      if (null != connLabel) {
        let str3 = "text-muted";
        const Text = tmp2(5846).Text;
        if (connFailed) {
          str3 = "text-feedback-critical";
        }
        const obj8 = { variant: "body-xs/medium", color: str3, children: connLabel };
        tmp22Result4 = tmp22(Text, obj8);
      }
      items6[1] = tmp22Result4;
      let tmp20Result = null;
      if (queuedCount > 0) {
        const obj9 = { accessibilityRole: "button", hitSlop: 8, style: items7, onPress: tmp19, children: items8 };
        items7 = [, ];
        ({ chip: arr8[0], queuedChip: arr8[1] } = tmp);
        const PressableOpacity2 = tmp2(6951).PressableOpacity;
        const obj10 = { variant: "body-xs/medium", color: "text-muted", children: intl2.formatToPlainString(_modDef4454.REnNUn, obj11) };
        const Text2 = tmp2(5846).Text;
        intl2 = tmp2(1114).intl;
        obj11 = { count: queuedCount };
        items8 = [closure_8(Text2, obj10), ];
        let tmp22Result5 = null;
        if (null != queuedPreview) {
          tmp22Result5 = null;
          if ("" !== queuedPreview) {
            const obj12 = { variant: "body-xs/normal", color: "text-default", lineClamp: 1, style: tmp.queuedPreview, children: queuedPreview };
            tmp22Result5 = tmp22(tmp2(5846).Text, obj12);
          }
        }
        items8[1] = tmp22Result5;
        tmp20Result = tmp20(PressableOpacity2, obj9);
      }
      items6[2] = tmp20Result;
      let tmp20Result2 = null;
      if (null != runesUsedLabelsResult) {
        const obj13 = { accessibilityRole: "button", accessibilityLabel: runesUsedLabelsResult.aria, hitSlop: 8, style: tmp.chip, onPress: callback, children: items9 };
        const PressableOpacity3 = tmp2(6951).PressableOpacity;
        const obj14 = { variant: "body-xs/medium", color: "text-muted", children: runesUsedLabelsResult.text };
        items9 = [closure_8(projectId(5846).Text, obj14), ];
        const obj15 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED };
        const CircleInformationIcon = tmp2(6059).CircleInformationIcon;
        items9[1] = closure_8(CircleInformationIcon, obj15);
        tmp20Result2 = tmp20(PressableOpacity3, obj13);
      }
      items6[3] = tmp20Result2;
      obj4.children = items6;
      return closure_9(View, obj4);
    }
  }
  let tmp25 = thinking;
  const PressableOpacity = tmp2(6951).PressableOpacity;
  if (!thinking) {
    tmp25 = tmp24;
  }
  if (!tmp25) {
    tmp25 = tmp26;
  }
  const obj16 = { accessible: tmp25, accessibilityRole: str2, accessibilityState: tmp27, accessibilityLabel: null, accessibilityHint: null, hitSlop: 8, disabled: null, onPress: null, children: null };
  str2 = undefined;
  if (thinking) {
    str2 = "button";
  }
  tmp27 = undefined;
  if (thinking) {
    tmp27 = { expanded: thinkingOpen };
    const obj17 = { expanded: thinkingOpen };
  }
  if (thinkingLabelResult === rOmyii) {
    if (null != retry) {
      const tmp2Result6 = projectId(19432);
      retrySpokenLineResult = tmp2Result6.retrySpokenLine(retry);
    }
    obj16.accessibilityLabel = retrySpokenLineResult;
    let stringResult;
    if (thinking) {
      const intl = tmp2(1114).intl;
      stringResult = intl.string(tmp12(4454)["0Kemnh"]);
    }
    obj16.accessibilityHint = stringResult;
    obj16.disabled = !thinking;
    obj16.onPress = onToggleThinking;
    const obj18 = { line: thinkingLabelTextResult, rotating: thinkingLabelResult === first, immediate: flag, retrying: thinkingLabelResult === rOmyii };
    obj16.children = closure_8(ThinkingIndicator, obj18);
    tmp22Result6 = tmp22(PressableOpacity, obj16);
  }
  if (thinking) {
    retrySpokenLineResult = thinkingLabelTextResult;
  }
};
