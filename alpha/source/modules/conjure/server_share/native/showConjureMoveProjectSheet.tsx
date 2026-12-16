// Module ID: 19325
// Function ID: 19326
// Name: showConjureMoveProjectSheet
// Dependencies: [5, 19, 17, 21, 5310, 575, 19326, 19331, 1114, 4451, 5740, 6022, 7779, 10962, 6939, 12566, 6778, 7722, 5831, 7018, 6927, 10961, 5845, 2]
// Exports: default

// Module 19325 (showConjureMoveProjectSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5740 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 10961 */;
import UserIcon from "UserIcon" /* 12566 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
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
  let intl8;
  let intl9;
  let items;
  let obj10;
  let obj12;
  let obj3;
  let obj4;
  let obj8;
  let pending;
  let progress;
  let project;
  let stringResult2;
  let title;
  let tmp12;
  let tmp18;
  let tmp19;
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
          return { value: "IconComponent", done: "IconComponent" };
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
            return { value: "IconComponent", done: "IconComponent" };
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
  const stringResult = intl.string(require("module_4451").wcTYHC);
  let c7 = stringResult;
  const intl2 = onMakeCopy(fromServer[8]).intl;
  let stringResult1 = intl2.string(require("module_4451")["4GZfkV"]);
  const tmp9 = destination === onMakeCopy(fromServer[6]).CONJURE_MOVE_PERSONAL;
  selected = tmp9;
  let found = guilds.find((id) => id.id === destination);
  if (found == null) {
    found = null;
  }
  let tmp11 = fromServer;
  if (!tmp11) {
    tmp11 = guilds.length > 0;
  }
  if (null != progress) {
    let tmp16Result2;
    if (null != project) {
      let obj2 = { startExpanded: true, children: pending(destination, obj3) };
      obj3 = { style: tmp.progress, children: pending(tmp2(tmp3[13]), obj4) };
      const ActionSheet2 = tmp6(tmp3[12]).ActionSheet;
      obj4 = { project, title: null, subtitle: null, steps: null };
      ({ title: obj15.title, subtitle: obj15.subtitle, steps: obj15.steps } = progress);
      tmp16Result2 = pending(ActionSheet2, obj2);
    }
    return tmp16Result2;
  }
  if (tmp9) {
    let obj5 = { IconComponent: tmp6(tmp3[15]).UserIcon };
    let TableRowIcon = tmp6(tmp3[14]).TableRowIcon;
    tmp12 = pending(TableRowIcon, obj5);
  } else if (null != found) {
    obj = { guild: found, size: tmp6(tmp3[16]).GuildIconSizes.SMALL_32 };
    const tmp2Result = require("GuildIcon");
    tmp12 = pending(tmp2Result, obj);
  }
  const tmp16 = pending;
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
  let obj7 = { header: tmp16(BottomSheetTitleHeader, { title: formatToPlainStringResult }), children: tmp18(tmp19, obj8) };
  obj8 = { style: tmp.content, children: items };
  const Text = tmp6(tmp3[18]).Text;
  const intl5 = tmp6(tmp3[8]).intl;
  const format = intl5.format;
  const tmp2Result2 = require("module_4451");
  const obj9 = { variant: "body-md/normal", color: "text-default", children: format(fromServer ? tmp2Result2.CYYB01 : tmp2Result2.Tm08Vx, obj10) };
  obj10 = {
    onMakeCopy: function makeCopy() {
      const tmp = pending;
      if (!tmp) {
        obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet(ConjureMoveProjectSheet_str);
        onMakeCopy();
      }
    }
  };
  items = [tmp16(Text, obj9), , , , ];
  const obj11 = { title: stringResult, helperText: stringResult2, hasIcons: null != tmp12, children: tmp16(TableRow, obj12) };
  const TableRowGroup = tmp6(tmp3[19]).TableRowGroup;
  tmp18 = c6;
  tmp19 = destination;
  if (tmp11) {
    stringResult2 = hint;
  } else {
    const intl6 = tmp6(tmp3[8]).intl;
    stringResult2 = intl6.string(tmp2(tmp3[9]).NXvmoQ);
  }
  obj12 = {
    icon: tmp12,
    label: stringResult1,
    labelLineClamp: 1,
    arrow: true,
    disabled: pending || !tmp11,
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
        TableRowIcon = tmp(6939).TableRowIcon;
        tmp7 = obj3;
      }
      showActionSheet(obj);
    }
  };
  TableRow = tmp6(tmp3[20]).TableRow;
  if (!tmp9) {
    let name;
    if (found != null) {
      name = found.name;
    }
    if (name == null) {
      const intl7 = tmp6(tmp3[8]).intl;
      name = intl7.string(tmp2(tmp3[9])["UMvU+1"]);
    }
    stringResult1 = name;
  }
  items[1] = tmp16(TableRowGroup, obj11);
  let tmp16Result = null;
  if (null != error) {
    const obj13 = { variant: "body-sm/medium", color: "text-feedback-critical", accessibilityRole: "alert", children: error };
    tmp16Result = tmp16(tmp6(tmp3[18]).Text, obj13);
  }
  items[2] = tmp16Result;
  const obj14 = {
    variant: "primary",
    text: intl8.string(require("module_4451").EGt8GG),
    loading: pending,
    disabled: null == destination,
    onPress: function confirm() {
      return obj(...arguments);
    }
  };
  const Button = tmp6(tmp3[22]).Button;
  intl8 = tmp6(tmp3[8]).intl;
  items[3] = tmp16(Button, obj14);
  const obj29 = {
    variant: "secondary",
    text: intl9.string(onMakeCopy(tmp3[8]).t["ETE/oC"]),
    disabled: pending,
    onPress() {
      obj = _undefined(fromServer[10]);
      return obj.hideActionSheet(c7);
    }
  };
  const Button2 = tmp6(tmp3[22]).Button;
  intl9 = tmp6(tmp3[8]).intl;
  items[4] = tmp16(Button2, obj29);
  tmp16Result2 = tmp16(ActionSheet, obj7);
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
