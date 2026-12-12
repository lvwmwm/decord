// Module ID: 19186
// Function ID: 19187
// Name: showConjureMoveProjectSheet
// Dependencies: [5, 19, 17, 21, 5244, 575, 19187, 1113, 4381, 5671, 5953, 6869, 12433, 6708, 7709, 7652, 5762, 6948, 6857, 10841, 5776, 2]
// Exports: default

// Module 19186 (showConjureMoveProjectSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 10841 */;
import UserIcon from "UserIcon" /* 12433 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let c2, c3, importDefault;

let hasOwnProperty;
let metroRequire;
let obj2;
function ConjureMoveProjectSheet(onMakeCopy) {
  let TableRow;
  let c6;
  let closure_1;
  let error;
  let formatToPlainStringResult;
  let fromServer;
  let hint;
  let intl8;
  let intl9;
  let items;
  let obj5;
  let obj7;
  let obj9;
  let pending;
  let project;
  let stringResult2;
  let title;
  let tmp11;
  let tmp17;
  let tmp18;
  onMakeCopy = onMakeCopy.onMakeCopy;
  importDefault = undefined;
  fromServer = undefined;
  pending = undefined;
  c6 = undefined;
  let selected;
  let obj = function _confirm() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let closure_0;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          let tmp;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              tmp = undefined;
              c2 = 1;
              c3 = 1;
              const obj5 = { value: closure_2_1.submit(), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            tmp = value;
            if (null != tmp) {
              obj = tmp4(c2[9]);
              obj.hideActionSheet(title);
              const obj7 = { text: tmp.message, variant: "success" };
              const obj2 = tmp4(c2[10]);
              obj2.open(title, obj7);
              const _setTimeout = setTimeout;
              const timerId = setTimeout(tmp.open, 300);
            }
            c3 = 3;
            return { value: "JSON", done: "JSON" };
          }
        } catch (tmp17) {
          c3 = 3;
          throw tmp17;
        }
      }
    });
    return obj(...arguments);
  };
  const projectId = onMakeCopy.projectId;
  const tmp3 = fromServer;
  let tmp = selected();
  const tmp4 = require("useConjureMoveProject")(projectId);
  importDefault = tmp4;
  ({ project, fromServer } = tmp4);
  const guilds = tmp4.guilds;
  const destination = tmp4.destination;
  ({ hint, pending } = tmp4);
  ({ error, pickDestination: c6 } = tmp4);
  let tmp5 = onMakeCopy;
  const intl = onMakeCopy(fromServer[7]).intl;
  const stringResult = intl.string(require("module_4381").wcTYHC);
  let c7 = stringResult;
  const intl2 = onMakeCopy(fromServer[7]).intl;
  let stringResult1 = intl2.string(require("module_4381")["4GZfkV"]);
  const tmp8 = destination === onMakeCopy(fromServer[6]).CONJURE_MOVE_PERSONAL;
  selected = tmp8;
  let found = guilds.find((id) => id.id === destination);
  if (found == null) {
    found = null;
  }
  let tmp10 = fromServer;
  if (!tmp10) {
    tmp10 = guilds.length > 0;
  }
  if (tmp8) {
    let obj2 = { IconComponent: tmp5(tmp3[12]).UserIcon };
    let TableRowIcon = tmp5(tmp3[11]).TableRowIcon;
    tmp11 = pending(TableRowIcon, obj2);
  } else if (null != found) {
    obj = { guild: found, size: tmp5(tmp3[13]).GuildIconSizes.SMALL_32 };
    const tmp2Result = require("GuildIcon");
    tmp11 = pending(tmp2Result, obj);
  }
  const ActionSheet = tmp5(tmp3[14]).ActionSheet;
  const BottomSheetTitleHeader = tmp5(tmp3[15]).BottomSheetTitleHeader;
  if (null != project) {
    const intl4 = tmp5(tmp3[7]).intl;
    let obj3 = { projectName: project.name };
    formatToPlainStringResult = intl4.formatToPlainString(tmp2(tmp3[8]).JkFQk4, obj3);
  } else {
    const intl3 = tmp5(tmp3[7]).intl;
    formatToPlainStringResult = intl3.string(tmp2(tmp3[8]).J9OF2X);
  }
  let obj4 = { header: tmp15(BottomSheetTitleHeader, { title: formatToPlainStringResult }), children: tmp17(tmp18, obj5) };
  obj5 = { style: tmp.content, children: items };
  tmp17 = c6;
  const Text = tmp5(tmp3[16]).Text;
  const intl5 = tmp5(tmp3[7]).intl;
  const format = intl5.format;
  const tmp2Result2 = require("module_4381");
  let obj6 = { variant: "body-md/normal", color: "text-default", children: format(fromServer ? tmp2Result2.CYYB01 : tmp2Result2.Tm08Vx, obj7) };
  obj7 = {
    onMakeCopy: function makeCopy() {
      const tmp = pending;
      if (!tmp) {
        obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet(ConjureMoveProjectSheet_str);
        onMakeCopy();
      }
    }
  };
  items = [pending(Text, obj6), , , , ];
  const obj8 = { title: stringResult, helperText: stringResult2, hasIcons: null != tmp11, children: pending(TableRow, obj9) };
  const TableRowGroup = tmp5(tmp3[17]).TableRowGroup;
  tmp18 = destination;
  if (tmp10) {
    stringResult2 = hint;
  } else {
    const intl6 = tmp5(tmp3[7]).intl;
    stringResult2 = intl6.string(tmp2(tmp3[8]).NXvmoQ);
  }
  obj9 = {
    icon: tmp11,
    label: stringResult1,
    labelLineClamp: 1,
    arrow: true,
    disabled: pending || !tmp10,
    onPress: function pickFromList() {
      let TableRowIcon;
      let id;
      let obj2;
      let obj4;
      let tmp5;
      let tmp7;
      obj = { key: ConjureMoveProjectDestinationSheet, stackingBehavior: "stack", content: hasOwnProperty(tmp5, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      obj2 = {
        sheetKey: ConjureMoveProjectDestinationSheet,
        title,
        guilds,
        selectedGuildId: id,
        onPick(id) {
          return closure_1_6(id.id);
        },
        otherOption: tmp7
      };
      id = undefined;
      ActionSheetActionCreators;
      tmp5 = ConjureServerPickerSheetDefault;
      if (found != null) {
        id = found.id;
      }
      tmp7 = undefined;
      if (fromServer) {
        const obj3 = {
          label: stringResult1,
          icon: hasOwnProperty(TableRowIcon, obj4),
          selected,
          onPick() {
              return closure_1_6(onMakeCopy(fromServer[6]).CONJURE_MOVE_PERSONAL);
            }
        };
        obj4 = { IconComponent: UserIcon.UserIcon };
        TableRowIcon = tmp(6869).TableRowIcon;
        tmp7 = obj3;
      }
      showActionSheet(obj);
    }
  };
  TableRow = tmp5(tmp3[18]).TableRow;
  if (!tmp8) {
    let name;
    if (found != null) {
      name = found.name;
    }
    if (name == null) {
      const intl7 = tmp5(tmp3[7]).intl;
      name = intl7.string(tmp2(tmp3[8])["UMvU+1"]);
    }
    stringResult1 = name;
  }
  items[1] = pending(TableRowGroup, obj8);
  let tmp15Result = null;
  if (null != error) {
    const obj10 = { variant: "body-sm/medium", color: "text-feedback-critical", accessibilityRole: "alert", children: error };
    tmp15Result = tmp15(tmp5(tmp3[16]).Text, obj10);
  }
  items[2] = tmp15Result;
  const obj11 = {
    variant: "primary",
    text: intl8.string(require("module_4381").EGt8GG),
    loading: pending,
    disabled: null == destination,
    onPress: function confirm() {
      return obj(...arguments);
    }
  };
  const Button = tmp5(tmp3[20]).Button;
  intl8 = tmp5(tmp3[7]).intl;
  items[3] = pending(Button, obj11);
  const obj12 = {
    variant: "secondary",
    text: intl9.string(tmp5(tmp3[7]).t["ETE/oC"]),
    disabled: pending,
    onPress() {
      obj = closure_1(fromServer[9]);
      return obj.hideActionSheet(c7);
    }
  };
  const Button2 = tmp5(tmp3[20]).Button;
  intl9 = tmp5(tmp3[7]).intl;
  items[4] = pending(Button2, obj12);
  return pending(ActionSheet, obj4);
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const ConjureMoveProjectSheet_str = "ConjureMoveProjectSheet";
const ConjureMoveProjectDestinationSheet = "ConjureMoveProjectDestinationSheet";
let obj = { content: obj2 };
obj2 = { gap: nativeDefault.space.PX_16 };
let closure_9 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/server_share/native/showConjureMoveProjectSheet.tsx");

export default function showConjureMoveProjectSheet(arg0) {
  let obj2;
  const obj = { key: ConjureMoveProjectSheet_str, content: hasOwnProperty(ConjureMoveProjectSheet, obj2) };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  obj2 = {};
  ActionSheetActionCreators;
  const merged = Object.assign(arg0);
  showActionSheet(obj);
};
