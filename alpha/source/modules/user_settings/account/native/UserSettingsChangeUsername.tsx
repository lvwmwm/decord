// Module ID: 16734
// Function ID: 16735
// Name: UserSettingsChangeUsername
// Dependencies: [5, 32, 19, 17, 1389, 1071, 21, 5242, 575, 6015, 16735, 5762, 1113, 1506, 504, 2180, 16736, 7360, 7355, 1287, 1507, 9084, 6969, 7366, 7318, 2]
// Exports: default

// Module 16734 (UserSettingsChangeUsername)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5762 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let closure_1, closure_2, importAll, navigation;

let closure_12;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let unpackModuleId;
function UsernameStatusMessage(showHint) {
  let P;
  let P2;
  showHint = showHint.showHint;
  const usernameStatus = showHint.usernameStatus;
  const str = showHint(6015);
  const match = str.match(usernameStatus);
  let obj = { type: showHint(16735).NameValidationState.ERROR, message: P.select() };
  const _with = match.with;
  P = showHint(6015).P;
  const _withResult = _with(obj, (children) => {
    const obj = { variant: "body-xs/medium", color: "text-feedback-critical", children };
    return closure_1_11(showHint(dependencyMap[11]).Text, obj);
  });
  const _with2 = _withResult.with;
  const obj2 = { type: showHint(16735).NameValidationState.AVAILABLE, message: P2.select() };
  P2 = showHint(6015).P;
  const _with2Result = _with2(obj2, (children) => {
    const obj = { variant: "body-xs/medium", color: "text-feedback-positive", children };
    return closure_1_11(showHint(dependencyMap[11]).Text, obj);
  });
  return _with2Result.otherwise(() => {
    let intl;
    let tmp = null;
    if (showHint) {
      const obj = { variant: "body-xs/medium", color: "text-default", children: intl.string(intl3.t.z7c4bP) };
      const Text = Text_Text.Text;
      intl = intl3.intl;
      tmp = unpackModuleId(Text, obj);
    }
    return tmp;
  });
}
({ View: metroImportDefault, ScrollView: metroImportAll } = react_native);
const UserSettingsSections = Constants.UserSettingsSections;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { background: obj2, container: { padding: 16 }, inputs: { flex: 1, flexDirection: "row", marginTop: 8 }, username: { flex: 2 }, discriminator: { flex: 1 }, divider: obj3, dividerInner: obj4 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { width: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, marginBottom: 8 };
obj4 = { flex: 1, marginVertical: 12, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_SELECTED };
let closure_13 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/account/native/UserSettingsChangeUsername.tsx");

export default function UserSettingsChangeUsername() {
  let constants;
  let first1;
  let intl;
  let intl2;
  let isMatch;
  let items4;
  let items5;
  let items6;
  let obj16;
  let obj6;
  let onSubmitEditing;
  let str6;
  let value;
  let tmp = closure_13();
  const tmp2 = navigation;
  let tmp3 = value;
  let obj = navigation(value[13]);
  navigation = obj.useNavigation();
  let obj2 = navigation(value[14]);
  const items = [onSubmitEditing];
  const stateFromStores = obj2.useStateFromStores(items, () => callback.getCurrentUser());
  let obj4 = stateFromStores(value[15]);
  let canEditDiscriminatorResult = obj4.canEditDiscriminator(stateFromStores);
  if (canEditDiscriminatorResult) {
    let hasUniqueUsernameResult;
    if (stateFromStores != null) {
      hasUniqueUsernameResult = stateFromStores.hasUniqueUsername();
    }
    canEditDiscriminatorResult = !hasUniqueUsernameResult;
  }
  importAll = canEditDiscriminatorResult;
  let obj5 = react;
  let str;
  const useState = react.useState;
  if (stateFromStores != null) {
    str = stateFromStores.username;
  }
  if (str == null) {
    str = "";
  }
  const tmp10 = first1(useState(str), 2);
  value = tmp10[0];
  let closure_4 = tmp10[1];
  let str2;
  const useState2 = obj5.useState;
  if (stateFromStores != null) {
    str2 = stateFromStores.discriminator;
  }
  if (str2 == null) {
    str2 = "";
  }
  const tmp9Result = first1(useState2(str2), 2);
  first1 = tmp9Result[0];
  const tmp14 = tmp9Result[1];
  [obj6, react] = first1(obj5.useState(null), 2);
  first1(obj5.useState(null), 2);
  let hasUniqueUsernameResult1;
  const useUsernameStatus = tmp2(tmp3[16]).useUsernameStatus;
  tmp2(tmp3[16]);
  if (stateFromStores != null) {
    hasUniqueUsernameResult1 = stateFromStores.hasUniqueUsername();
  }
  let username;
  const tmp18 = !hasUniqueUsernameResult1;
  if (stateFromStores != null) {
    username = stateFromStores.username;
  }
  const usernameStatus = useUsernameStatus(value, !tmp18, false, username);
  const ref = obj5.useRef(null);
  let username1;
  if (stateFromStores != null) {
    username1 = stateFromStores.username;
  }
  let tmp23 = value !== username1;
  if (!tmp23) {
    let discriminator;
    if (stateFromStores != null) {
      discriminator = stateFromStores.discriminator;
    }
    tmp23 = first1 !== discriminator;
  }
  if (tmp23) {
    let tmp25 = !canEditDiscriminatorResult;
    if (canEditDiscriminatorResult) {
      const obj7 = /^\d+$/;
      isMatch = obj7.test(first1);
      if (isMatch) {
        const _parseInt = parseInt;
        isMatch = parseInt(first1) > 0;
      }
      tmp25 = isMatch;
    }
    tmp23 = tmp25;
  }
  isMatch = tmp23;
  const items1 = [tmp23, canEditDiscriminatorResult, first1, navigation, stateFromStores, value];
  onSubmitEditing = obj5.useCallback(() => {
    let closure_0;
    const tmp = isMatch;
    if (tmp) {
      const tmp3 = first;
      const obj = stateFromStores(first[17]);
      const tmp4 = constants;
      obj.setSection(constants.ACCOUNT_CONFIRM_PASSWORD);
      const obj2 = {
        onSubmit() {
            return closure_0(...arguments);
          },
        onSuccess() {
            const dispatch = closure_0.dispatch;
            const CommonActions = navigation(first[20]).CommonActions;
            dispatch(CommonActions.navigate(constants.ACCOUNT));
          }
      };
      const push = navigation.push;
      const ACCOUNT_CONFIRM_PASSWORD = constants.ACCOUNT_CONFIRM_PASSWORD;
      navigation = closure_4((value) => {
        let c3 = 0;
        let c4 = 0;
        return (function*(arg0, value) {
          let obj4;
          let tmp31;
          if (c4 === 2) {
            c4 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              return { value, done: true };
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            try {
              let v6OrEarlierAPIError;
              c4 = 2;
              if (0 === username) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 3;
                  return { value, done: true };
                } else {
                  closure_2 = tmp4;
                  closure_1 = tmp;
                  value = undefined;
                  v6OrEarlierAPIError = undefined;
                  if (null == closure_1) {
                    c4 = 3;
                    return { value: null, done: true };
                  } else {
                    closure_1_6(null);
                    const user = { username, password: tmp40, discriminator: tmp31 };
                    tmp31 = undefined;
                    if (closure_2) {
                      tmp31 = closure_1_5;
                    }
                    username = 1;
                    c4 = 1;
                    const obj5 = { value: obj4.saveAccountChanges(user, { close: false }), done: false };
                    obj4 = closure_2_2(closure_2_3[18]);
                    return obj5;
                  }
                }
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                return { value, done: true };
              } else {
                if (!value.ok) {
                  const self = this;
                  const self2 = this;
                  v6OrEarlierAPIError = new value(closure_2_3[19]).V6OrEarlierAPIError(value);
                  const dispatch = value.dispatch;
                  const CommonActions = value(closure_2_3[20]).CommonActions;
                  dispatch(CommonActions.navigate(constants.ACCOUNT_CHANGE_USERNAME));
                  closure_1_6(v6OrEarlierAPIError);
                  c4 = 3;
                  return { value: null, done: true };
                }
                c4 = 3;
                return { value, done: true };
              }
            } catch (tmp34) {
              c4 = 3;
              throw tmp34;
            }
          }
        })();
      });
      push(ACCOUNT_CONFIRM_PASSWORD, obj2);
    }
  }, items1);
  const items2 = [canEditDiscriminatorResult, onSubmitEditing];
  const items3 = [tmp23, onSubmitEditing, navigation];
  const callback1 = obj5.useCallback(() => {
    const tmp = importAll;
    if (tmp) {
      const current = ref.current;
      if (current != null) {
        current.focus();
      }
    } else {
      callback();
    }
  }, items2);
  const layoutEffect = obj5.useLayoutEffect(() => {
    let onPress;
    let obj = {
      headerRight(arg0) {
        let intl;
        let tmp = null;
        if (isMatch) {
          const obj = { onPress, label: intl.string(navigation(first[12]).t["R3BPH+"]) };
          const HeaderTextButton = navigation(first[21]).HeaderTextButton;
          const merged = Object.assign(arg0);
          intl = navigation(first[12]).intl;
          tmp = closure_2_11(HeaderTextButton, obj);
        }
        return tmp;
      }
    };
    navigation.setOptions(obj);
  }, items3);
  if (null == stateFromStores) {
    return null;
  } else {
    let obj9;
    let fieldMessage;
    if (obj6 != null) {
      fieldMessage = obj6.getFieldMessage("username");
    }
    if (fieldMessage == null) {
      let fieldMessage1;
      if (obj6 != null) {
        fieldMessage1 = obj6.getFieldMessage("discriminator");
      }
      fieldMessage = fieldMessage1;
    }
    let tmp33 = usernameStatus;
    if (null != fieldMessage) {
      const obj3 = { type: tmp2(tmp3[10]).NameValidationState.ERROR, message: fieldMessage };
      tmp33 = obj3;
    }
    const tmp34 = closure_11;
    const TextInput = tmp2(tmp3[22]).TextInput;
    if (canEditDiscriminatorResult) {
      obj9 = { ref, containerStyle: tmp.discriminator, keyboardType: "numeric", value: first1, onChange: tmp14, onSubmitEditing, placeholder: "1337", returnKeyType: "done", autoCapitalize: "none", clearable: true, leadingText: "#", maxLength: 4 };
      const obj8 = { ref, containerStyle: tmp.discriminator, keyboardType: "numeric", value: first1, onChange: tmp14, onSubmitEditing, placeholder: "1337", returnKeyType: "done", autoCapitalize: "none", clearable: true, leadingText: "#", maxLength: 4 };
    } else {
      obj9 = { ref, containerStyle: tmp.discriminator, value: `#${tmp13}`, clearable: false, disabled: true };
    }
    const obj10 = { style: tmp.background, keyboardShouldPersistTaps: "handled", alwaysBounceVertical: false, children: items4 };
    items4 = [, ];
    const tmp34Result = tmp34(TextInput, obj9);
    items4[0] = tmp34(stateFromStores(tmp3[23]), {});
    const obj11 = { style: tmp.container, children: items5 };
    const obj12 = { children: intl.string(tmp2(tmp3[12]).t.IEpCBQ) };
    const tmp5Result = stateFromStores(tmp3[24]);
    intl = tmp2(tmp3[12]).intl;
    items5 = [tmp34(tmp5Result, obj12), , ];
    const obj13 = { style: tmp.inputs, children: items6 };
    const obj14 = {
      containerStyle: tmp.username,
      textContentType: "username",
      value,
      enableAndroidSanitizedInputWorkaround: stateFromStores.hasUniqueUsername(),
      onChange: function onChangeUsername(str) {
          let hasUniqueUsernameResult;
          const obj = stateFromStores;
          if (stateFromStores != null) {
            hasUniqueUsernameResult = obj.hasUniqueUsername();
          }
          let formatted = str;
          if (hasUniqueUsernameResult) {
            formatted = str.toLowerCase();
          }
          closure_4(formatted);
          react(null);
        },
      onSubmitEditing: callback1,
      placeholder: intl2.string(tmp2(tmp3[12]).t.IEpCBQ),
      returnKeyType: str6,
      autoCapitalize: "none",
      autoFocus: true
    };
    const TextInput2 = tmp2(tmp3[22]).TextInput;
    intl2 = tmp2(tmp3[12]).intl;
    str6 = "done";
    const tmp37 = isMatch;
    if (canEditDiscriminatorResult) {
      str6 = "next";
    }
    items6 = [tmp34(TextInput2, obj14), , ];
    let tmp34Result2 = !stateFromStores.hasUniqueUsername();
    stateFromStores.hasUniqueUsername();
    if (tmp34Result2) {
      const obj15 = { style: tmp.divider, children: tmp34(ref, obj16) };
      obj16 = { style: tmp.dividerInner };
      tmp34Result2 = tmp34(tmp38, obj15);
    }
    items6[1] = tmp34Result2;
    items6[2] = !stateFromStores.hasUniqueUsername() && tmp34Result;
    stateFromStores.hasUniqueUsername();
    items5[1] = closure_12(ref, obj13);
    const obj17 = { usernameStatus: tmp33, showHint: stateFromStores.hasUniqueUsername() };
    items5[2] = tmp34(UsernameStatusMessage, obj17);
    items4[1] = closure_12(ref, obj11);
    return closure_12(tmp37, obj10);
  }
};
