// Module ID: 19868
// Function ID: 19869
// Name: ConjureWorkVibeyardLinkSheet
// Dependencies: [5, 32, 19, 17, 21, 5398, 575, 11050, 11054, 6117, 5834, 19523, 19869, 1114, 4499, 7876, 7817, 7135, 5939, 2]
// Exports: showConjureWorkVibeyardLinkSheet

// Module 19868 (ConjureWorkVibeyardLinkSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import toastUtils from "toastUtils" /* 6117 */;
import conjurePublishFailure from "conjurePublishFailure" /* 11050 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 11054 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let _undefined, _undefined2, closure_2;

let metroImportAll;
let metroImportDefault;
let obj2;
function showLinkFailure(message) {
  let obj = conjurePublishFailure;
  let obj2 = {
    showPublishBlocked: ConjurePublishBlockedSheetDefault,
    showError(text) {
      const obj = toastUtils;
      const obj2 = { text, variant: "critical" };
      return obj.showToast(obj2);
    }
  };
  const result = obj.showConjurePublishFailure(obj2, message);
}
class ConjureWorkVibeyardLinkSheet {
  constructor(guildId) {
    let BottomSheetTitleHeader;
    let c4;
    let c5;
    let closure_3;
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let items2;
    let obj2;
    let obj3;
    let str;
    let tmp15;
    let tmp16;
    let tmp4;
    let tmp6;
    guildId = guildId.guildId;
    const onOpenProject = guildId.onOpenProject;
    str = undefined;
    _asyncToGenerator = undefined;
    _slicedToArray = undefined;
    react = undefined;
    const tmp = closure_10();
    [str, _asyncToGenerator] = react.useState("");
    const tmp3 = _slicedToArray(react.useState(null), 2);
    [tmp4, c4] = tmp3;
    [tmp6, c5] = _slicedToArray(react.useState(false), 2);
    const tmp5 = _slicedToArray(react.useState(false), 2);
    let closure_6 = react.useRef(false);
    const ref = react.useRef(false);
    const effect = react.useEffect(() => {
      ref.current = true;
      return () => {
        ref.current = false;
      };
    }, []);
    const items = [onOpenProject];
    const callback = react.useCallback((arg0) => {
      closure_3(arg0);
      _undefined(null);
    }, []);
    const callback1 = react.useCallback((arg0) => {
      if (ref.current) {
        const obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet(ConjureWorkVibeyardLinkSheet_str);
        onOpenProject(arg0);
      }
    }, items);
    const items1 = [callback1, guildId, str];
    const callback2 = react.useCallback(_asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let closure_1;
      let v2;
      let v3;
      if (_undefined2 === 2) {
        _undefined2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj5 = { value, done: true };
          return obj5;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c3;
        try {
          let projectId;
          let openedOnApproval;
          _undefined2 = 2;
          if (0 === _undefined) {
            if (arg0 === 1) {
              _undefined2 = 3;
              throw value;
            } else if (arg0 === 2) {
              _undefined2 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              guildId = undefined;
              projectId = undefined;
              openedOnApproval = undefined;
              if (!ref.current) {
                const obj2 = guildId(closure_2[11]);
                const result = obj2.parseConjureVibeyardLinkInput(str);
                if (result.ok) {
                  ref.current = true;
                  _undefined2(true);
                  _undefined(null);
                  c3 = 2;
                  const obj7 = {
                    guildId,
                    externalAppName: null,
                    projectName: null,
                    onApprovalRequired: callback1,
                    onLinked() {
                                  let intl;
                                  const obj = { text: intl.string(closure_1_1(closure_1_2[14]).HskzlW) };
                                  const showToast = closure_1_0(closure_1_2[9]).showToast;
                                  closure_1_0(closure_1_2[9]);
                                  intl = closure_1_0(closure_1_2[13]).intl;
                                  return showToast(obj);
                                },
                    onLateFailure
                  };
                  ({ normalizedInput: obj4.externalAppName, suggestedProjectName: obj4.projectName } = result);
                  _undefined = 3;
                  _undefined2 = 1;
                  const obj11 = { value: tmp(closure_2[12])(obj7), done: false };
                  return obj11;
                } else {
                  const obj3 = guildId(closure_2[11]);
                  _undefined(obj3.conjureVibeyardLinkErrorMessage(result.reason));
                }
              }
            }
          } else if (1 === _undefined) {
            c3 = 0;
            closure_129_6.current = false;
            const tmp53 = closure_2;
            if (closure_129_7.current) {
              closure_129_5(false);
            }
            throw tmp53;
          } else {
            if (2 === _undefined) {
              c3 = 1;
              let message = closure_2;
              if (closure_129_7.current) {
                const _Error = Error;
                const tmp36 = closure_129_4;
                if (message instanceof Error) {
                  message = message.message;
                } else {
                  let intl = guildId(closure_2[13]).intl;
                  message = intl.string(tmp(closure_2[14]).gMWZeG);
                }
                tmp36(message);
              } else {
                onLateFailure(message);
              }
            } else if (arg0 === 1) {
              _undefined2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_6.current = false;
              if (closure_129_7.current) {
                closure_129_5(false);
              }
              _undefined2 = 3;
              let obj = { value, done: true };
              return obj;
            } else {
              guildId = value;
              projectId = guildId.projectId;
              openedOnApproval = guildId.openedOnApproval;
              if (closure_129_7.current) {
                closure_129_3("");
                const tmp14 = openedOnApproval;
                if (!tmp14) {
                  closure_129_8(projectId);
                }
              }
              c3 = 1;
            }
            c3 = 0;
            closure_129_6.current = false;
            if (closure_129_7.current) {
              closure_129_5(false);
            }
          }
          _undefined2 = 3;
          return { value: "JSON", done: null };
        } catch (tmp78) {
          closure_2 = tmp78;
          if (0 === c3) {
            _undefined2 = 3;
            throw tmp78;
          } else if (1 === tmp80) {
            _undefined = 1;
          } else {
            _undefined = 2;
          }
        }
      }
    }), items1);
    let obj = { header: ref(BottomSheetTitleHeader, obj2), children: tmp15(tmp16, obj3) };
    const ActionSheet = guildId(str[15]).ActionSheet;
    obj2 = { title: intl.string(onOpenProject(str[14]).pUwtr2) };
    BottomSheetTitleHeader = guildId(str[16]).BottomSheetTitleHeader;
    intl = guildId(str[13]).intl;
    let tmp14 = onOpenProject;
    obj3 = { style: tmp.content, children: items2 };
    const obj4 = { accessibilityLabel: intl2.string(onOpenProject(str[14]).Ri5Lql), placeholder: intl3.string(onOpenProject(str[14])["ssf0/8"]), value: str, onChange: callback, errorMessage: tmp4, maxLength: tmp12(tmp13[11]).CONJURE_EXTERNAL_APP_NAME_MAX_LENGTH, autoCapitalize: "none", autoCorrect: false, autoComplete: "off", keyboardType: "url", returnKeyType: "done", onSubmitEditing: callback2, disabled: tmp6, autoFocus: true };
    const TextInput = guildId(str[17]).TextInput;
    intl2 = guildId(str[13]).intl;
    intl3 = guildId(str[13]).intl;
    tmp15 = callback1;
    tmp16 = closure_6;
    items2 = [tmp11(TextInput, obj4), ];
    let obj5 = { variant: "primary", size: "md", text: intl4.string(tmp14(tmp13[14]).jIDeOT), loading: tmp6, disabled: tmp6, onPress: callback2 };
    const Button = tmp12(tmp13[18]).Button;
    intl4 = tmp12(tmp13[13]).intl;
    if (!tmp6) {
      tmp6 = "" === str.trim();
    }
    items2[1] = ref(Button, obj5);
    return ref(ActionSheet, obj);
  }
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const ConjureWorkVibeyardLinkSheet_str = "ConjureWorkVibeyardLinkSheet";
let obj = { content: obj2 };
obj2 = { gap: nativeDefault.space.PX_16 };
const authStore = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/home/native/ConjureWorkVibeyardLinkSheet.tsx");

export const CONJURE_WORK_VIBEYARD_LINK_SHEET_KEY = "ConjureWorkVibeyardLinkSheet";
export { ConjureWorkVibeyardLinkSheet };
export function showConjureWorkVibeyardLinkSheet(arg0) {
  let guildId;
  let onOpenProject;
  ({ guildId, onOpenProject } = arg0);
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  const obj = { key: ConjureWorkVibeyardLinkSheet_str, content: metroImportDefault(ConjureWorkVibeyardLinkSheet, { guildId, onOpenProject }) };
  showActionSheet(obj);
}
