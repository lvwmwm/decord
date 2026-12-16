// Module ID: 14005
// Function ID: 14006
// Name: ConjureShareAccess
// Dependencies: [19, 17, 21, 5310, 575, 14006, 5740, 14011, 2126, 14011, 1114, 4451, 7018, 6927, 14012, 5830, 5831, 5845, 7771, 6021, 9090, 6939, 6036, 13024, 2]
// Exports: default

// Module 14005 (ConjureShareAccess)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import ToastUtils from "ToastUtils" /* 6021 */;
import ClipboardUtils from "ClipboardUtils" /* 7771 */;
import showShareActionSheet from "showShareActionSheet" /* 9090 */;
import ConjureSharingModeSheet from "ConjureSharingModeSheet" /* 14011 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
function PublicLinkRows(link) {
  let TableRowIcon;
  let TableRowIcon2;
  let intl;
  let intl2;
  let intl3;
  let items2;
  let obj3;
  let obj5;
  link = link.link;
  const disabled = link.disabled;
  const items = [link];
  const items1 = [link];
  const callback = react.useCallback(() => {
    const obj = ClipboardUtils;
    obj.copy(link);
    const obj2 = ToastUtils;
    obj2.presentLinkCopied();
  }, items);
  const callback1 = react.useCallback(() => {
    const obj = showShareActionSheet;
    const obj2 = { url: link };
    obj.showShareActionSheet(obj2, "ConjureShareAccess");
  }, items1);
  let obj = { description: intl.string(_modDef4451.KLSEDd), hasIcons: true, children: items2 };
  const TableRowGroup = link(7018).TableRowGroup;
  intl = link(1114).intl;
  let obj2 = { icon: closure_5(TableRowIcon, obj3), label: intl2.string(link(1114).t.WqhZss), subLabel: link, subLabelLineClamp: 1, disabled, onPress: callback };
  const TableRow = link(6927).TableRow;
  obj3 = { IconComponent: link(6036).LinkIcon };
  TableRowIcon = link(6939).TableRowIcon;
  intl2 = link(1114).intl;
  items2 = [closure_5(TableRow, obj2), ];
  const obj4 = { icon: closure_5(TableRowIcon2, obj5), label: intl3.string(link(1114).t.RDE0Sc), disabled, onPress: callback1 };
  const TableRow2 = link(6927).TableRow;
  obj5 = { IconComponent: link(13024).ShareIcon };
  TableRowIcon2 = link(6939).TableRowIcon;
  intl3 = link(1114).intl;
  items2[1] = closure_5(TableRow2, obj4);
  return closure_6(TableRowGroup, obj);
}
let react = react_mod;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { body: obj2, notice: obj3, noticeText: { flex: 1 } };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureShareAccess.tsx");

export default function ConjureShareAccess(sharing) {
  let Stack;
  let Text;
  let Text2;
  let changeMode;
  let changing;
  let closure_3;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let isOwner;
  let items2;
  let items3;
  let loadFailed;
  let mode;
  let obj10;
  let obj13;
  let obj8;
  let stringResult;
  let tmp18Result;
  sharing = sharing.sharing;
  mode = undefined;
  changeMode = undefined;
  react = undefined;
  const project = sharing.project;
  const tmp = closure_7();
  ({ isOwner, mode } = sharing);
  const options = sharing.options;
  ({ changing, loadFailed, changeMode } = sharing);
  let tmp2 = options;
  const tmp4 = options(changeMode[5])(project, sharing);
  const found = options.find((value) => value.value === mode);
  react = react.useRef(changeMode);
  const items = [changeMode];
  const effect = react.useEffect(() => {
    closure_3.current = changeMode;
  }, items);
  const items1 = [options, mode];
  const canChange = sharing.canChange;
  let tmp8 = !canChange;
  const callback = react.useCallback(() => {
    let ref;
    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
    ActionSheetActionCreatorsDefault;
    const obj = {
      options,
      value: mode,
      onChange(AUTO_DISMISS) {
        return ref.current(AUTO_DISMISS);
      }
    };
    const tmp2 = asyncRequire(14011, dependencyMap.paths);
    openLazy(tmp2, ConjureSharingModeSheet.CONJURE_SHARING_MODE_SHEET_KEY, obj, "stack");
  }, items1);
  if (canChange) {
    tmp8 = changing;
  }
  if (!tmp8) {
    tmp8 = null == mode && !loadFailed;
  }
  if (isOwner) {
    let tmp13;
    if ("collaborators" === mode) {
      let description;
      if (found != null) {
        description = found.description;
      }
      tmp13 = description;
    }
    stringResult = tmp13;
  } else {
    const intl = mode(tmp3[10]).intl;
    stringResult = intl.string(tmp2(tmp3[11]).WLBlI4);
  }
  let obj = { style: tmp.body, children: items2 };
  const TableRowGroup = mode(tmp3[12]).TableRowGroup;
  const obj2 = { label: intl2.string(tmp2(changeMode[11]).SOmT0e), subLabel: stringResult, trailing: tmp18Result, arrow: !tmp8, disabled: tmp8, onPress: callback };
  const TableRow = mode(tmp3[13]).TableRow;
  intl2 = mode(tmp3[10]).intl;
  tmp18Result = undefined;
  if (null != found) {
    const obj3 = { text: found.label };
    tmp18Result = tmp18(tmp19(tmp3[13]).TableRow.TrailingText, obj3);
  }
  items2 = [, , , , ];
  const obj4 = { hasIcons: false, children: closure_5(TableRow, obj2) };
  items2[0] = closure_5(TableRowGroup, obj4);
  let tmp18Result5 = null;
  if ("public" === mode) {
    const obj5 = { link: tmp4.link, disabled: changing };
    tmp18Result5 = tmp18(PublicLinkRows, obj5);
  }
  items2[1] = tmp18Result5;
  let tmp18Result6 = null;
  if ("link" === mode) {
    const obj6 = { shareLink: tmp4, isOwner, disabled: changing };
    tmp18Result6 = tmp18(tmp2(tmp3[14]), obj6);
  }
  items2[2] = tmp18Result6;
  let tmp18Result7 = null;
  if (loadFailed) {
    tmp18Result7 = null;
    if (!changing) {
      tmp18Result7 = null;
      if ("public" !== mode) {
        const obj7 = { accessibilityRole: "alert", style: tmp.notice, children: closure_6(Stack, obj8) };
        obj8 = { direction: "horizontal", spacing: tmp2(changeMode[4]).space.PX_8, align: "center", children: items3 };
        Stack = tmp19(tmp3[15]).Stack;
        const obj9 = { style: tmp.noticeText, children: closure_5(Text2, obj10) };
        obj10 = { variant: "body-sm/normal", color: "text-feedback-critical", children: intl4.string(tmp2(changeMode[11])["0e9nOP"]) };
        Text2 = tmp19(tmp3[16]).Text;
        intl4 = tmp19(tmp3[10]).intl;
        items3 = [closure_5(View, obj9), ];
        const obj11 = { variant: "secondary", size: "sm", text: intl5.string(mode(changeMode[10]).t["5911Lb"]), onPress: sharing.reload };
        const Button = tmp19(tmp3[17]).Button;
        intl5 = tmp19(tmp3[10]).intl;
        items3[1] = closure_5(Button, obj11);
        tmp18Result7 = tmp18(tmp17, obj7);
      }
    }
  }
  items2[3] = tmp18Result7;
  let tmp18Result8 = null;
  if (sharing.saveFailed) {
    const obj12 = { accessibilityRole: "alert", style: tmp.notice, children: closure_5(Text, obj13) };
    obj13 = { variant: "body-sm/normal", color: "text-feedback-critical", children: intl3.string(tmp2(changeMode[11]).wzqQPR) };
    Text = tmp19(tmp3[16]).Text;
    intl3 = tmp19(tmp3[10]).intl;
    tmp18Result8 = tmp18(tmp17, obj12);
  }
  items2[4] = tmp18Result8;
  return closure_6(View, obj);
};
