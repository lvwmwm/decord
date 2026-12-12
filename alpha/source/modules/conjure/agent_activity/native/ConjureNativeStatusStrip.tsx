// Module ID: 19462
// Function ID: 19463
// Name: ConjureNativeStatusStrip
// Dependencies: [32, 19, 17, 7827, 15487, 21, 5244, 575, 19288, 15486, 15490, 504, 10836, 1113, 5671, 19463, 19464, 6866, 4381, 19465, 5762, 5975, 2]
// Exports: default

// Module 19462 (ConjureNativeStatusStrip)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10836 */;
import AILoaderConstants from "AILoaderConstants" /* 15487 */;
import ConjureStatusLabels from "ConjureStatusLabels" /* 19288 */;
import ConjureUsageSheet from "ConjureUsageSheet" /* 19463 */;
import ConjureQueuedSheet from "ConjureQueuedSheet" /* 19464 */;
import ConjureNativeTurnTimerDefault from "ConjureNativeTurnTimer" /* 19465 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

const ConjureUsageSheetDefault = ConjureUsageSheet;

let c9;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
function ThinkingIndicator(line) {
  let AIShimmer;
  let closure_3;
  let first;
  let items3;
  let obj5;
  let str;
  let text;
  let tmp4;
  line = line.line;
  const rotating = line.rotating;
  let immediate = line.immediate;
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
  if (!immediate) {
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
  const obj4 = { style: tmp.label, accessibilityElementsHidden: rotating, importantForAccessibility: str, children: closure_8(AIShimmer, obj5) };
  str = "auto";
  const tmp13 = closure_9;
  if (rotating) {
    str = "no-hide-descendants";
  }
  obj5 = { ref, text, variant: "body-xs/medium", color: "text-subtle", duration: line(text[8]).INDICATOR_PASS_MS, delay: null };
  AIShimmer = tmp16(tmp17[10]).AIShimmer;
  items3[1] = closure_8(ref2, obj4);
  return tmp13(ref2, obj3);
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
  let intl3;
  let items7;
  let items8;
  let items9;
  let obj11;
  let onToggleThinking;
  let projectUsage;
  let queuedCount;
  let remixStartedAt;
  let saving;
  let str2;
  let stringResult1;
  let thinking;
  let thinkingOpen;
  let tmp10;
  let tmp24;
  let tmp25;
  let turnStartedAt;
  projectId = projectId.projectId;
  ({ thinking, remixStartedAt, saving } = projectId);
  ({ turnStartedAt, compacting } = projectId);
  if (saving === undefined) {
    saving = false;
  }
  let flag = projectId.recalling;
  if (flag === undefined) {
    flag = false;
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
  const obj3 = { activity, compacting, saving, remixing: null != remixStartedAt, recalling: flag, controlling, publishPending: tmp10, publishing: stateFromStores, publishAdds: stateFromStores1 };
  tmp10 = stateFromStores;
  const thinkingLabel = projectId(19288).thinkingLabel;
  projectId(19288);
  if (stateFromStores) {
    tmp10 = tmp8;
  }
  const thinkingLabelResult = thinkingLabel(obj3);
  const intl = tmp2(1113).intl;
  const stringResult = intl.string(thinkingLabelResult);
  let runesUsedLabelsResult = null;
  const first = tmp2(19288).RECALLING_LINES[0];
  if (null != projectUsage) {
    const tmp2Result2 = projectId(19288);
    runesUsedLabelsResult = tmp2Result2.runesUsedLabels(projectUsage);
  }
  let tmp15 = null != activity && "" !== activity.text;
  if (thinking) {
    if (!tmp15) {
      tmp15 = thinkingOpen;
    }
    thinking = tmp15;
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
  if (!(thinking || null != remixStartedAt || saving)) {
    if (!flag) {
      let tmp20Result6;
      if (!controlling) {
        tmp20Result6 = null;
      }
      obj6.children = tmp20Result6;
      const items5 = [closure_8(View, obj6), ];
      let tmp20Result = null;
      if (null != remixStartedAt) {
        const obj7 = { startedAt: remixStartedAt, variant: "body-xs/medium" };
        tmp20Result = tmp20(ConjureNativeTurnTimerDefault, obj7);
      }
      items5[1] = tmp20Result;
      obj5.children = items5;
      const items6 = [closure_9(View, obj5), , , ];
      let tmp20Result4 = null;
      if (null != connLabel) {
        let str3 = "text-muted";
        const Text = tmp2(5762).Text;
        if (connFailed) {
          str3 = "text-feedback-critical";
        }
        const obj8 = { variant: "body-xs/medium", color: str3, children: connLabel };
        tmp20Result4 = tmp20(Text, obj8);
      }
      items6[1] = tmp20Result4;
      let tmp18Result = null;
      if (queuedCount > 0) {
        const obj9 = { accessibilityRole: "button", hitSlop: 8, style: items7, onPress: tmp17, children: items8 };
        items7 = [, ];
        ({ chip: arr8[0], queuedChip: arr8[1] } = tmp);
        const PressableOpacity2 = tmp2(6866).PressableOpacity;
        const obj10 = { variant: "body-xs/medium", color: "text-muted", children: intl3.formatToPlainString(_modDef4381.REnNUn, obj11) };
        const Text2 = tmp2(5762).Text;
        intl3 = tmp2(1113).intl;
        obj11 = { count: queuedCount };
        items8 = [closure_8(Text2, obj10), ];
        let tmp20Result5 = null;
        if (null != queuedPreview) {
          tmp20Result5 = null;
          if ("" !== queuedPreview) {
            const obj12 = { variant: "body-xs/normal", color: "text-default", lineClamp: 1, style: tmp.queuedPreview, children: queuedPreview };
            tmp20Result5 = tmp20(tmp2(5762).Text, obj12);
          }
        }
        items8[1] = tmp20Result5;
        tmp18Result = tmp18(PressableOpacity2, obj9);
      }
      items6[2] = tmp18Result;
      let tmp18Result2 = null;
      if (null != runesUsedLabelsResult) {
        const obj13 = { accessibilityRole: "button", accessibilityLabel: runesUsedLabelsResult.aria, hitSlop: 8, style: tmp.chip, onPress: callback, children: items9 };
        const PressableOpacity3 = tmp2(6866).PressableOpacity;
        const obj14 = { variant: "body-xs/medium", color: "text-muted", children: runesUsedLabelsResult.text };
        items9 = [closure_8(projectId(5762).Text, obj14), ];
        const obj15 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED };
        const CircleInformationIcon = tmp2(5975).CircleInformationIcon;
        items9[1] = closure_8(CircleInformationIcon, obj15);
        tmp18Result2 = tmp18(PressableOpacity3, obj13);
      }
      items6[3] = tmp18Result2;
      obj4.children = items6;
      return closure_9(View, obj4);
    }
  }
  let tmp23 = thinking;
  const PressableOpacity = tmp2(6866).PressableOpacity;
  if (!thinking) {
    tmp23 = tmp22;
  }
  const obj16 = { accessible: tmp23, accessibilityRole: str2, accessibilityState: tmp24, accessibilityLabel: tmp25, accessibilityHint: stringResult1, hitSlop: 8, disabled: !thinking, onPress: onToggleThinking, children: closure_8(ThinkingIndicator, { line: stringResult, rotating: thinkingLabelResult === first, immediate: saving }) };
  str2 = undefined;
  if (thinking) {
    str2 = "button";
  }
  tmp24 = undefined;
  if (thinking) {
    tmp24 = { expanded: thinkingOpen };
    const obj17 = { expanded: thinkingOpen };
  }
  if (thinking) {
    tmp25 = stringResult;
  }
  stringResult1 = undefined;
  if (thinking) {
    const intl2 = tmp2(1113).intl;
    stringResult1 = intl2.string(_modDef4381["0Kemnh"]);
  }
  tmp20Result6 = tmp20(PressableOpacity, obj16);
};
