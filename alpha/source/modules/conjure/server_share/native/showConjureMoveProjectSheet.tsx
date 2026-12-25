// Module ID: 19545
// Function ID: 19546
// Name: showConjureMoveProjectSheet
// Dependencies: [5, 19, 17, 21, 5398, 575, 19546, 19548, 1114, 4499, 5834, 6116, 7876, 11333, 7034, 11261, 6873, 7817, 5925, 19549, 7113, 7022, 11332, 5939, 2]
// Exports: default

// Module 19545 (showConjureMoveProjectSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import UserIcon from "UserIcon" /* 11261 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 11332 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let c2, c3, importDefault;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
function ConjureMoveProjectSheet(onMakeCopy) {
  let TableRow;
  let _undefined;
  let c1;
  let c6;
  let error;
  let formatToPlainStringResult;
  let fromServer;
  let hint;
  let intl7;
  let intl8;
  let items;
  let obj11;
  let obj3;
  let obj4;
  let obj8;
  let pending;
  let progress;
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
      let closure_1;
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
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let message;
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
              message = undefined;
              c2 = 1;
              c3 = 1;
              const obj5 = { value: _undefined(), done: false };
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
            message = value;
            if (null != message) {
              obj = tmp4(c2[10]);
              obj.hideActionSheet(title);
              const obj7 = { text: message.message, variant: "success" };
              const obj2 = tmp4(c2[11]);
              obj2.open(title, obj7);
              const _setTimeout = setTimeout;
              const timerId = setTimeout(() => message.open(), 300);
            }
            c3 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp16) {
          c3 = 3;
          throw tmp16;
        }
      }
    });
    return obj(...arguments);
  };
  const projectId = onMakeCopy.projectId;
  let tmp = selected();
  const tmp3 = fromServer;
  const tmp4 = require("useConjureMoveProject")(projectId);
  let tmp5 = require("useConjureMoveProgress")(tmp4, null);
  ({ progress, run: c1 } = tmp5);
  ({ project, fromServer } = tmp4);
  const guilds = tmp4.guilds;
  const destination = tmp4.destination;
  ({ hint, pending } = tmp4);
  ({ error, pickDestination: c6 } = tmp4);
  const intl = onMakeCopy(fromServer[8]).intl;
  const stringResult = intl.string(require("module_4499").wcTYHC);
  let c7 = stringResult;
  const intl2 = onMakeCopy(fromServer[8]).intl;
  let stringResult1 = intl2.string(require("module_4499")["4GZfkV"]);
  const tmp9 = destination === onMakeCopy(fromServer[6]).CONJURE_MOVE_PERSONAL;
  selected = tmp9;
  let found = guilds.find((id) => id.id === destination);
  if (found == null) {
    found = null;
  }
  if (!fromServer) {
    fromServer = guilds.length > 0;
  }
  if (null != progress) {
    let tmp15Result2;
    if (null != project) {
      let obj2 = { startExpanded: true, children: pending(destination, obj3) };
      obj3 = { style: tmp.progress, children: pending(tmp2(tmp3[13]), obj4) };
      const ActionSheet2 = tmp6(tmp3[12]).ActionSheet;
      obj4 = { project, title: null, subtitle: null, steps: null };
      ({ title: obj14.title, subtitle: obj14.subtitle, steps: obj14.steps } = progress);
      tmp15Result2 = pending(ActionSheet2, obj2);
    }
    return tmp15Result2;
  }
  if (tmp9) {
    let obj5 = { IconComponent: tmp6(tmp3[15]).UserIcon };
    let TableRowIcon = tmp6(tmp3[14]).TableRowIcon;
    tmp11 = pending(TableRowIcon, obj5);
  } else if (null != found) {
    obj = { guild: found, size: tmp6(tmp3[16]).GuildIconSizes.SMALL_32 };
    const tmp2Result = require("GuildIcon");
    tmp11 = pending(tmp2Result, obj);
  }
  const ActionSheet = tmp6(tmp3[12]).ActionSheet;
  const BottomSheetTitleHeader = tmp6(tmp3[17]).BottomSheetTitleHeader;
  if (null != project) {
    const intl4 = tmp6(tmp3[8]).intl;
    let obj6 = { projectName: project.name };
    formatToPlainStringResult = intl4.formatToPlainString(tmp2(tmp3[9]).JkFQk4, obj6);
  } else {
    const intl3 = tmp6(tmp3[8]).intl;
    formatToPlainStringResult = intl3.string(tmp2(tmp3[9]).J9OF2X);
  }
  let obj7 = { header: tmp15(BottomSheetTitleHeader, { title: formatToPlainStringResult }), children: tmp17(tmp18, obj8) };
  obj8 = { style: tmp.content, children: items };
  const obj9 = {
    variant: "body-md/normal",
    color: "text-default",
    children: require("conjureMoveProjectBody")(tmp4, function makeCopy() {
      const tmp = pending;
      if (!tmp) {
        obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet(ConjureMoveProjectSheet_str);
        onMakeCopy();
      }
    })
  };
  const Text = tmp6(tmp3[18]).Text;
  items = [tmp15(Text, obj9), , , , ];
  const obj10 = { title: stringResult, helperText: stringResult2, hasIcons: null != tmp11, children: pending(TableRow, obj11) };
  const TableRowGroup = tmp6(tmp3[20]).TableRowGroup;
  tmp17 = c6;
  tmp18 = destination;
  if (fromServer) {
    stringResult2 = hint;
  } else {
    const intl5 = tmp6(tmp3[8]).intl;
    stringResult2 = intl5.string(tmp2(tmp3[9]).NXvmoQ);
  }
  obj11 = {
    icon: tmp11,
    label: stringResult1,
    labelLineClamp: 1,
    arrow: true,
    disabled: pending || !fromServer,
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
        TableRowIcon = tmp(7034).TableRowIcon;
        tmp7 = obj3;
      }
      showActionSheet(obj);
    }
  };
  TableRow = tmp6(tmp3[21]).TableRow;
  if (!tmp9) {
    let name;
    if (found != null) {
      name = found.name;
    }
    if (name == null) {
      const intl6 = tmp6(tmp3[8]).intl;
      name = intl6.string(tmp2(tmp3[9])["UMvU+1"]);
    }
    stringResult1 = name;
  }
  items[1] = pending(TableRowGroup, obj10);
  let tmp15Result = null;
  if (null != error) {
    const obj12 = { variant: "body-sm/medium", color: "text-feedback-critical", accessibilityRole: "alert", children: error };
    tmp15Result = tmp15(tmp6(tmp3[18]).Text, obj12);
  }
  items[2] = tmp15Result;
  const obj13 = {
    variant: "primary",
    text: intl7.string(require("module_4499").EGt8GG),
    loading: pending,
    disabled: null == destination,
    onPress: function confirm() {
      return obj(...arguments);
    }
  };
  const Button = tmp6(tmp3[23]).Button;
  intl7 = tmp6(tmp3[8]).intl;
  items[3] = pending(Button, obj13);
  const obj27 = {
    variant: "secondary",
    text: intl8.string(onMakeCopy(tmp3[8]).t["ETE/oC"]),
    disabled: pending,
    onPress() {
      obj = _undefined(fromServer[10]);
      return obj.hideActionSheet(c7);
    }
  };
  const Button2 = tmp6(tmp3[23]).Button;
  intl8 = tmp6(tmp3[8]).intl;
  items[4] = pending(Button2, obj27);
  tmp15Result2 = tmp15(ActionSheet, obj7);
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const ConjureMoveProjectSheet_str = "ConjureMoveProjectSheet";
const ConjureMoveProjectDestinationSheet = "ConjureMoveProjectDestinationSheet";
let createStyles = createStyles_mod;
let obj = { content: obj2, progress: obj3 };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingBottom: nativeDefault.space.PX_16 };
let closure_9 = createStyles(obj);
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
