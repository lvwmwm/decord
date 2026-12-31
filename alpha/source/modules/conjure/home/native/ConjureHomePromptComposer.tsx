// Module ID: 11389
// Function ID: 11390
// Name: ConjureHomePromptComposer
// Dependencies: [32, 19, 17, 21, 5398, 575, 11353, 11367, 5534, 11339, 5835, 11335, 11340, 11390, 11400, 11393, 11538, 11491, 11507, 1114, 4499, 2]
// Exports: default, useConjureHomeTarget

// Module 11389 (ConjureHomePromptComposer)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import mergeProps from "mergeProps" /* 5534 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import ConjureEffortPicker from "ConjureEffortPicker" /* 11335 */;
import conjureTarget from "conjureTarget" /* 11353 */;
import useConjureProjects from "useConjureProjects" /* 11367 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
let tmp;
const ConjureLandingModelChoices = tmp(11340);
let react = react_mod;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { composerAccessory: obj2 };
obj2 = { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomePromptComposer.tsx");

export default function ConjureHomePromptComposer(target) {
  let composePrompt;
  let disabled;
  let guilds;
  let intl;
  let items4;
  let modelSettings;
  let obj3;
  let onChangeModelSettings;
  let onChangeTarget;
  let onCreated;
  let onTargetRequired;
  let placeholder;
  let targetPlaceholder;
  let tmp20Result;
  let tmp23;
  let tmp5;
  let tmp6;
  target = target.target;
  ({ guilds, onTargetRequired } = target);
  ({ modelSettings, onChangeModelSettings, disabled } = target);
  ({ onChangeTarget, targetPlaceholder, composePrompt, onCreated, placeholder } = target);
  if (disabled === undefined) {
    disabled = false;
  }
  let flag = target.composerReady;
  if (flag === undefined) {
    flag = true;
  }
  let focusRequest = target.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  const onSendingChange = target.onSendingChange;
  const ref = target.ref;
  react = undefined;
  modelSettings = undefined;
  onChangeModelSettings = undefined;
  let sending;
  let handleSend;
  const onFocusChange = target.onFocusChange;
  let obj = react;
  const tmp2 = handleSend();
  react = react.useRef(null);
  const items = [ref];
  const memo = react.useMemo(() => {
    const obj = mergeProps;
    return obj.mergeRefs(closure_4, ref);
  }, items);
  let tmp4 = ref(react.useState(null), 2);
  [tmp5, tmp6] = tmp4;
  if (null != onChangeModelSettings) {
    if (modelSettings == null) {
      modelSettings = null;
    }
    tmp5 = modelSettings;
  }
  modelSettings = tmp5;
  if (onChangeModelSettings == null) {
    onChangeModelSettings = tmp6;
  }
  onTargetRequired(onSendingChange[9])();
  const items1 = [tmp5, onChangeModelSettings];
  const callback = obj.useCallback(() => {
    let ConjureEffortPickerSheet;
    let obj2;
    let tmp4;
    const tmp3 = ActionSheetActionCreators;
    const showActionSheet = tmp3.showActionSheet;
    let CONJURE_DEFAULT_TIER_SETTINGS = modelSettings;
    const obj = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, stackingBehavior: "stack", content: tmp4(ConjureEffortPickerSheet, obj2) };
    ConjureEffortPickerSheet = ConjureEffortPicker.ConjureEffortPickerSheet;
    tmp4 = metroRequire;
    if (modelSettings == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange: onChangeModelSettings };
    showActionSheet(obj);
  }, items1);
  const callback1 = obj.useCallback(() => {
    const current = ref.current;
    let clearResult;
    if (current != null) {
      clearResult = current.clear();
    }
    return clearResult;
  }, []);
  let tmp13 = null;
  const callback2 = obj.useCallback((arg0, arg1, arg2) => {
    let flag = null != ref.current;
    if (flag) {
      const current = tmp.current;
      current.restore(arg0, arg1, arg2);
      flag = true;
    }
    return flag;
  }, []);
  if (null != target) {
    tmp13 = null;
    if (target !== target(onSendingChange[6]).CONJURE_TARGET_USER) {
      tmp13 = target;
    }
  }
  const tmp15 = onTargetRequired(onSendingChange[13])({ guildId: tmp13, modelSettings: tmp5, composePrompt, onCreated, onResetComposer: callback1, onRestoreComposer: callback2, composerReady: flag });
  sending = tmp15.sending;
  handleSend = tmp15.handleSend;
  const items2 = [handleSend, onTargetRequired, target];
  const items3 = [onSendingChange, sending];
  const callback3 = obj.useCallback((arg0, arg1) => {
    let resolved;
    if (null == target) {
      if (onTargetRequired != null) {
        tmp5();
      }
      resolved = Promise.resolve(false);
    } else {
      resolved = handleSend(arg0, arg1);
    }
    return resolved;
  }, items2);
  const effect = obj.useEffect(() => {
    if (onSendingChange != null) {
      tmp(sending);
    }
  }, items3);
  if (!sending) {
    sending = disabled;
  }
  const someResult = null == target || target === target(tmp8[6]).CONJURE_TARGET_USER || guilds.some((id) => id.id === target);
  let obj2 = { projectId: target(onSendingChange[15]).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onSendFiles: callback3, sending, focusRequest, onFocusChange, ref: memo, placeholder, stackedAccessory: tmp23(modelSettings, obj3) };
  obj3 = { style: tmp2.composerAccessory, children: items4 };
  tmp23 = sending;
  const tmp7Result = onTargetRequired(onSendingChange[14]);
  if (someResult) {
    const obj4 = { target, guilds, onChange: onChangeTarget, placeholder: targetPlaceholder };
    tmp20Result = tmp20(tmp7(tmp8[16]), obj4);
  } else {
    tmp20Result = tmp20(tmp24, {});
  }
  items4 = [tmp20Result, ];
  const obj5 = { IconComponent: target(onSendingChange[18]).FiltersHorizontalIcon, onPress: callback, disabled: sending, accessibilityLabel: intl.string(onTargetRequired(onSendingChange[20])["k2JN/p"]) };
  const tmp7Result2 = onTargetRequired(onSendingChange[17]);
  intl = tmp22(tmp8[19]).intl;
  items4[1] = onChangeModelSettings(tmp7Result2, obj5);
  return onChangeModelSettings(tmp7Result, obj2);
};
export function useConjureHomeTarget(ConjureHomeLanding) {
  let first;
  let setTarget;
  [first, setTarget] = react.useState(conjureTarget.CONJURE_TARGET_USER);
  const obj = useConjureProjects;
  const guilds = obj.useConjureEligibleGuilds(ConjureHomeLanding);
  let target = first;
  if (first !== conjureTarget.CONJURE_TARGET_USER) {
    target = first;
    if (!guilds.some((id) => id.id === first)) {
      target = conjureTarget.CONJURE_TARGET_USER;
    }
  }
  return { target, setTarget, guilds };
}
