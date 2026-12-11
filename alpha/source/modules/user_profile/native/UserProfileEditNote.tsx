// Module ID: 15838
// Function ID: 15839
// Name: UserProfileEditNote
// Dependencies: [5, 32, 19, 17, 1071, 21, 5242, 1506, 15835, 6884, 14810, 7914, 1113, 5762, 7454, 15839, 5952, 2]
// Exports: default

// Module 15838 (UserProfileEditNote)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import NavigatorHeader from "NavigatorHeader" /* 6884 */;
import NoteActionCreatorsDefault from "NoteActionCreators" /* 15839 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c3, c5, maxLength, navigation;

let c9;
let metroImportAll;
let obj = function _updateNoteOrToast() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj3;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        c5 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_2 = tmp;
            c4 = 1;
            c3 = 2;
            c5 = 1;
            const obj6 = { value: obj3.updateNote(closure_0, closure_1), done: false };
            obj3 = NoteActionCreatorsDefault;
            return obj6;
          }
        } else {
          if (1 === tmp4) {
            c4 = 0;
            const obj2 = closure_130_0(closure_130_2[16]);
            const result = obj2.presentUserNoteSaveFailed();
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c5 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp13) {
        if (0 === c4) {
          c5 = 3;
          throw tmp13;
        } else {
          c3 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const ScrollView = react_native.ScrollView;
const NOTE_MAX_LENGTH = Constants.NOTE_MAX_LENGTH;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let closure_10 = createStyles.createStyles({ contentContainer: { paddingVertical: 24, paddingHorizontal: 16, gap: 8 } });
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEditNote.tsx");

export default function UserProfileEditNote(userId) {
  let closure_7;
  let intl;
  let intl3;
  let items3;
  let stringResult;
  userId = userId.userId;
  const onSave = userId.onSave;
  const onClose = userId.onClose;
  let flag = userId.shouldFocusInput;
  if (flag === undefined) {
    flag = false;
  }
  let value;
  maxLength = undefined;
  let callback;
  let ref;
  let tmp = closure_10();
  obj = userId(onClose[7]);
  navigation = obj.useNavigation();
  const tmp5 = onSave(onClose[8])(userId);
  const note = tmp5.note;
  let obj2 = note;
  let str = note;
  const loading = tmp5.loading;
  const useState = note.useState;
  if (note == null) {
    str = "";
  }
  const tmp6 = navigation(useState(str), 2);
  value = tmp6[0];
  maxLength = tmp8;
  const items = [userId, value, onSave];
  callback = obj2.useCallback(() => {
    function updateNoteOrToast() {
      return closure_1_11(...arguments);
    }
    !updateNoteOrToast(userId, first);
    if (onSave != null) {
      onSave();
    }
  }, items);
  ref = obj2.useRef(null);
  const items1 = [flag];
  const effect = obj2.useEffect(() => {
    const tmp = flag;
    if (tmp) {
      const current = ref.current;
      if (current != null) {
        current.focus();
      }
    }
  }, items1);
  const items2 = [navigation, note, value, onClose, callback];
  const layoutEffect = obj2.useLayoutEffect(() => {
    let obj2;
    obj = {
      headerLeft: obj2.getHeaderConditionalBackButton(() => {
        const promise = new Promise((arg0) => {
          let closure_0 = arg0;
          let str = closure_5;
          let tmp = closure_1_1(closure_1_2[10]);
          if (closure_5 == null) {
            str = "";
          }
          obj = {
            hasUnsavedChanges: str !== closure_6,
            onReset() {
              let str = closure_1_5;
              const tmp = closure_1_7;
              if (closure_1_5 == null) {
                str = "";
              }
              return tmp(str);
            },
            onContinue() {
              closure_0(true);
              if (closure_2_2 != null) {
                closure_2_2();
              }
            },
            onSave
          };
          tmp(obj);
        });
        return promise;
      }),
      headerRight() {
        let intl;
        let str;
        obj = {
          text: intl.string(userId(onClose[12]).t["R3BPH+"]),
          disabled: str === closure_1_6,
          onPress() {
            closure_1_8();
            if (closure_1_2 != null) {
              closure_1_2();
            }
          }
        };
        const HeaderActionButton = userId(onClose[11]).HeaderActionButton;
        intl = userId(onClose[12]).intl;
        str = note;
        const tmp = callback;
        if (note == null) {
          str = "";
        }
        return tmp(HeaderActionButton, obj);
      }
    };
    const setOptions = navigation.setOptions;
    obj2 = NavigatorHeader;
    setOptions(obj);
  }, items2);
  const obj3 = { contentContainerStyle: tmp.contentContainer, keyboardShouldPersistTaps: "always", children: items3 };
  const obj4 = { variant: "body-sm/semibold", children: intl.string(userId(onClose[12]).t["mQKv+v"]) };
  const Text = tmp2(tmp3[13]).Text;
  intl = tmp2(tmp3[12]).intl;
  items3 = [callback(Text, obj4), ];
  const obj5 = { ref, value, onChange: tmp6[1], maxLength, autoCorrect: false, autoCapitalize: "none", placeholder: stringResult, accessibilityLabel: intl3.string(userId(onClose[12]).t["mQKv+v"]) };
  const TextArea = tmp2(tmp3[14]).TextArea;
  const intl2 = tmp2(tmp3[12]).intl;
  const string = intl2.string;
  const t = tmp2(tmp3[12]).t;
  const tmp13 = ref;
  const tmp14 = value;
  const tmp15 = callback;
  if (loading) {
    stringResult = string(t["WLKx/9"]);
  } else {
    stringResult = string(t.tRZR6T);
  }
  intl3 = tmp2(tmp3[12]).intl;
  items3[1] = tmp15(TextArea, obj5);
  return tmp13(tmp14, obj3);
};
