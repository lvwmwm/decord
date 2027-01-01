// Module ID: 11393
// Function ID: 11394
// Name: ConjureHomePromptComposer
// Dependencies: [5, 32, 19, 17, 21, 5398, 575, 11357, 11371, 5534, 11341, 5835, 11337, 11342, 11394, 11404, 11421, 11397, 11549, 11502, 11518, 1114, 4499, 2]
// Exports: default, useConjureHomeTarget

// Module 11393 (ConjureHomePromptComposer)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import mergeProps from "mergeProps" /* 5534 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import ConjureEffortPicker from "ConjureEffortPicker" /* 11337 */;
import conjureTarget from "conjureTarget" /* 11357 */;
import useConjureProjects from "useConjureProjects" /* 11371 */;
import pickAndImportConjureProject from "pickAndImportConjureProject" /* 11404 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c5, c6, closure_3;

let metroImportAll;
let metroImportDefault;
let obj2;
let size;
let tmp;
const ConjureLandingModelChoices = tmp(11342);
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { composerAccessory: obj2, effortButton: size };
obj2 = { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, marginHorizontal: 0, borderRadius: nativeDefault.radii.sm };
let closure_9 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomePromptComposer.tsx");

export default function ConjureHomePromptComposer(target) {
  let composePrompt;
  let guilds;
  let intl;
  let items7;
  let modelSettings;
  let obj3;
  let onChangeModelSettings;
  let onChangeTarget;
  let onCreated;
  let onTargetRequired;
  let placeholder;
  let targetPlaceholder;
  let tmp29Result;
  let tmp32;
  let tmp33;
  let tmp6;
  let tmp7;
  target = target.target;
  ({ guilds, onTargetRequired } = target);
  ({ modelSettings, onChangeModelSettings, onCreated } = target);
  let flag = target.disabled;
  ({ onChangeTarget, targetPlaceholder, composePrompt, placeholder } = target);
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = target.composerReady;
  if (flag2 === undefined) {
    flag2 = true;
  }
  let focusRequest = target.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  const onSendingChange = target.onSendingChange;
  let ref;
  modelSettings = undefined;
  onChangeModelSettings = undefined;
  let first;
  let closure_10;
  let closure_11;
  let ref2;
  let callback3;
  target = undefined;
  let sending;
  let handleSend;
  let callback5;
  const onFocusChange = target.onFocusChange;
  let tmp2 = first();
  let obj = ref;
  ref = ref.useRef(null);
  const items = [ref];
  const memo = ref.useMemo(() => {
    const obj = mergeProps;
    return obj.mergeRefs(closure_6, ref);
  }, items);
  let tmp4 = onSendingChange;
  const tmp5 = onSendingChange(ref.useState(null), 2);
  [tmp6, tmp7] = tmp5;
  if (null != onChangeModelSettings) {
    if (modelSettings == null) {
      modelSettings = null;
    }
  }
  modelSettings = tmp6;
  if (onChangeModelSettings == null) {
    onChangeModelSettings = tmp7;
  }
  onTargetRequired(onCreated[10])();
  const items1 = [tmp6, onChangeModelSettings];
  const callback = obj.useCallback(() => {
    let ConjureEffortPickerSheet;
    let obj2;
    let tmp4;
    const tmp3 = ActionSheetActionCreators;
    const showActionSheet = tmp3.showActionSheet;
    let CONJURE_DEFAULT_TIER_SETTINGS = modelSettings;
    const obj = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, stackingBehavior: "stack", content: tmp4(ConjureEffortPickerSheet, obj2) };
    ConjureEffortPickerSheet = ConjureEffortPicker.ConjureEffortPickerSheet;
    tmp4 = metroImportDefault;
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
    flag = null != ref.current;
    if (flag) {
      const current = tmp.current;
      current.restore(arg0, arg1, arg2);
      flag = true;
    }
    return flag;
  }, []);
  const tmp4Result = tmp4(obj.useState(false), 2);
  first = tmp4Result[0];
  closure_10 = tmp4Result[1];
  closure_11 = obj.useRef(false);
  ref2 = obj.useRef(true);
  const effect = obj.useEffect(() => {
    ref2.current = true;
    return () => {
      ref2.current = false;
    };
  }, []);
  callback3 = obj.useCallback((arg0) => {
    if (ref2.current) {
      closure_10(arg0);
    }
  }, []);
  let tmp18 = null;
  if (null != target) {
    tmp18 = null;
    if (target !== target(onCreated[7]).CONJURE_TARGET_USER) {
      tmp18 = target;
    }
  }
  target = tmp18;
  const tmp20 = onTargetRequired(onCreated[14])({ guildId: tmp18, modelSettings: tmp6, composePrompt, onCreated, onResetComposer: callback1, onRestoreComposer: callback2, composerReady: flag2 });
  sending = tmp20.sending;
  handleSend = tmp20.handleSend;
  const items2 = [handleSend, onTargetRequired, target];
  const callback4 = obj.useCallback((arg0, arg1) => {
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
  const useCallback = obj.useCallback;
  let closure_0 = flag(function*(arg0, value) {
    let closure_2;
    closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = undefined;
            flag = sending;
            if (!flag) {
              flag = closure_3;
              if (!flag) {
                flag = ref.current;
                if (!flag) {
                  flag = closure_0;
                  if (null == closure_0) {
                    if (flag != null) {
                      flag();
                    }
                    c6 = 3;
                    return { value: false, done: true };
                  } else {
                    ref.current = true;
                    c4 = 2;
                    flag = tmp33();
                    c5 = 3;
                    c6 = 1;
                    const obj4 = { value: flag, done: false };
                    return obj4;
                  }
                }
              }
            }
            c6 = 3;
            return { value: false, done: true };
          }
        } else if (1 === c5) {
          c4 = 0;
          flag = ref;
          ref.current = false;
          throw closure_3;
        } else if (2 === c5) {
          c4 = 0;
          ref.current = false;
          c6 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          ref.current = false;
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_0 = value;
          flag = null != closure_0;
          if (flag) {
            flag = true;
            if (ref2.current) {
              tmp(closure_0);
              flag = true;
            }
          }
          c4 = 0;
          ref.current = false;
          c6 = 3;
          const obj = { value: flag, done: true };
          return obj;
        }
      } catch (tmp26) {
        closure_3 = tmp26;
        if (0 === c4) {
          c6 = 3;
          throw tmp26;
        } else if (1 === tmp28) {
          c5 = 1;
        } else {
          c5 = 2;
        }
      }
    }
  });
  const items3 = [flag, onCreated, onTargetRequired, sending, target];
  callback5 = useCallback(function() {
    return closure_0(...arguments);
  }, items3);
  const items4 = [tmp6, callback5, tmp18, callback3];
  const items5 = [tmp6, callback5, tmp18, callback3];
  const callback6 = obj.useCallback(() => {
    let guildId;
    let onImporting;
    callback5(() => {
      const obj = { guildId, modelSettings, onImporting };
      return onTargetRequired(onCreated[15])(obj);
    });
  }, items4);
  let tmp25 = sending;
  const callback7 = obj.useCallback((file) => callback5(() => {
    const obj = pickAndImportConjureProject;
    const obj2 = { guildId: target, modelSettings, file, onImporting: callback3 };
    return obj.importPickedConjureArchiveFile(obj2);
  }), items5);
  if (!sending) {
    tmp25 = first;
  }
  if (!tmp25) {
    tmp25 = flag;
  }
  const items6 = [first, onSendingChange, sending];
  const effect1 = obj.useEffect(() => {
    if (onSendingChange != null) {
      const tmp2 = sending || first;
      tmp(tmp2);
    }
  }, items6);
  let someResult = null == target;
  if (!someResult) {
    const tmp28 = target;
    someResult = target === target(tmp9[7]).CONJURE_TARGET_USER;
  }
  if (!someResult) {
    someResult = guilds.some((id) => id.id === target);
  }
  let obj2 = { projectId: target(tmp9[17]).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onImport: callback6, onImportHeldFile: callback7, onSendFiles: callback4, sending: tmp25, focusRequest, onFocusChange, ref: memo, placeholder, stackedAccessory: tmp32(tmp33, obj3) };
  tmp33 = ref;
  obj3 = { style: tmp2.composerAccessory, children: items7 };
  tmp32 = onChangeModelSettings;
  const tmp8Result = onTargetRequired(onCreated[16]);
  if (someResult) {
    let obj4 = { target, guilds, onChange: onChangeTarget, placeholder: targetPlaceholder };
    tmp29Result = tmp29(tmp8(tmp9[18]), obj4);
  } else {
    tmp29Result = tmp29(tmp33, {});
  }
  items7 = [tmp29Result, ];
  let obj5 = { style: tmp2.effortButton, IconComponent: tmp31(tmp9[20]).FiltersHorizontalIcon, onPress: callback, disabled: tmp25, accessibilityLabel: intl.string(tmp8(tmp9[22])["k2JN/p"]) };
  const tmp8Result2 = onTargetRequired(onCreated[19]);
  intl = tmp31(tmp9[21]).intl;
  items7[1] = modelSettings(tmp8Result2, obj5);
  return modelSettings(tmp8Result, obj2);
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
