// Module ID: 15136
// Function ID: 15137
// Name: ConjureHomePromptComposer
// Dependencies: [32, 19, 17, 21, 5398, 575, 15137, 15138, 5534, 11337, 5835, 11333, 11338, 15139, 15149, 15142, 15179, 13785, 15156, 1114, 4499, 2]
// Exports: default, useConjureHomeTarget

// Module 15136 (ConjureHomePromptComposer)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import mergeProps from "mergeProps" /* 5534 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import ConjureEffortPicker from "ConjureEffortPicker" /* 11333 */;
import conjureTarget from "conjureTarget" /* 15137 */;
import useConjureProjects from "useConjureProjects" /* 15138 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
let tmp;
const ConjureLandingModelChoices = tmp(11338);
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { composerAccessory: obj2 };
obj2 = { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomePromptComposer.tsx");

export default function ConjureHomePromptComposer(target) {
  let disabled;
  let guilds;
  let intl;
  let items3;
  let modelSettings;
  let obj3;
  let onChangeModelSettings;
  let onChangeTarget;
  let onCreated;
  let placeholder;
  let tmp18Result;
  let tmp20;
  let tmp5;
  let tmp6;
  target = target.target;
  ({ guilds, modelSettings, onChangeModelSettings, disabled } = target);
  ({ onChangeTarget, onCreated, placeholder } = target);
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
  modelSettings = undefined;
  onChangeModelSettings = undefined;
  let sending;
  const onFocusChange = target.onFocusChange;
  let obj = modelSettings;
  const tmp2 = closure_8();
  _slicedToArray = modelSettings.useRef(null);
  const items = [ref];
  const memo = modelSettings.useMemo(() => {
    const obj = mergeProps;
    return obj.mergeRefs(closure_3, ref);
  }, items);
  let tmp4 = _slicedToArray(modelSettings.useState(null), 2);
  [tmp5, tmp6] = tmp4;
  if (null != onChangeModelSettings) {
    if (modelSettings == null) {
      modelSettings = null;
    }
  }
  modelSettings = tmp5;
  if (onChangeModelSettings == null) {
    onChangeModelSettings = tmp6;
  }
  onSendingChange(ref[9])();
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
  const callback2 = obj.useCallback((arg0, arg1, arg2) => {
    let flag = null != ref.current;
    if (flag) {
      const current = tmp.current;
      current.restore(arg0, arg1, arg2);
      flag = true;
    }
    return flag;
  }, []);
  let tmp14 = null;
  if (target !== target(ref[6]).CONJURE_TARGET_USER) {
    tmp14 = target;
  }
  const tmp15 = onSendingChange(ref[13])({ guildId: tmp14, modelSettings: tmp5, onCreated, onResetComposer: callback1, onRestoreComposer: callback2, composerReady: flag });
  sending = tmp15.sending;
  const items2 = [onSendingChange, sending];
  const handleSend = tmp15.handleSend;
  const effect = obj.useEffect(() => {
    if (onSendingChange != null) {
      tmp(sending);
    }
  }, items2);
  if (!sending) {
    sending = disabled;
  }
  let obj2 = { projectId: target(ref[15]).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onSendFiles: handleSend, sending, focusRequest, onFocusChange, ref: memo, placeholder, stackedAccessory: tmp20(onChangeModelSettings, obj3) };
  const tmp17 = target === target(ref[6]).CONJURE_TARGET_USER || guilds.some((id) => id.id === target);
  obj3 = { style: tmp2.composerAccessory, children: items3 };
  tmp20 = closure_7;
  const tmp7Result = onSendingChange(ref[14]);
  if (tmp17) {
    const obj4 = { target, guilds, onChange: onChangeTarget };
    tmp18Result = tmp18(tmp7(tmp8[16]), obj4);
  } else {
    tmp18Result = tmp18(tmp21, {});
  }
  items3 = [tmp18Result, ];
  const obj5 = { IconComponent: target(ref[18]).FiltersHorizontalIcon, onPress: callback, disabled: sending, accessibilityLabel: intl.string(onSendingChange(ref[20])["k2JN/p"]) };
  const tmp7Result2 = onSendingChange(ref[17]);
  intl = tmp13(tmp8[19]).intl;
  items3[1] = sending(tmp7Result2, obj5);
  return sending(tmp7Result, obj2);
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
