// Module ID: 19642
// Function ID: 19643
// Name: ConjureQueuedSheet
// Dependencies: [32, 19, 17, 1391, 21, 5315, 575, 19440, 504, 5755, 7794, 7737, 1114, 4454, 5846, 5860, 2]
// Exports: default

// Module 19642 (ConjureQueuedSheet)
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import Text_Text from "Text/Text" /* 5846 */;
import conjureQueuedMessage from "conjureQueuedMessage" /* 19440 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1391 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let currentUser, dependencyMap, importDefault;

let StyleSheet;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
let obj4;
function ConjureQueuedRow(arg0) {
  let c0;
  let c1;
  let content;
  let divided;
  let intl3;
  let items1;
  let items2;
  let items3;
  let obj4;
  let onAction;
  let steerable;
  let tmp3;
  let tmp5;
  let tmp7;
  ({ content, onAction } = arg0);
  c0 = undefined;
  c1 = undefined;
  ({ divided, steerable } = arg0);
  const tmp = closure_11();
  [tmp3, c0] = react.useState(false);
  _slicedToArray(react.useState(false), 2);
  [tmp5, c1] = react.useState(false);
  const item = tmp.item;
  _slicedToArray(react.useState(false), 2);
  const callback = react.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.lines.length > 3), []);
  if (divided) {
    const items = [item, tmp.divider];
    tmp7 = items;
  } else {
    tmp7 = item;
  }
  let tmp9Result = null;
  if (null != onAction) {
    let stringResult = content;
    const tmp10 = ConjureQueuedRowActions;
    const tmp9 = metroImportAll;
    if ("" === content) {
      const intl = intl5.intl;
      stringResult = intl.string(_modDef4454["07XimM"]);
    }
    const obj = { message: stringResult, steerable, onAction };
    tmp9Result = tmp9(tmp10, obj);
  }
  if ("" === content) {
    const obj2 = { style: tmp7, children: items1 };
    const obj3 = { variant: "body-sm/normal", color: "text-muted", children: intl3.string(_modDef4454["07XimM"]) };
    const Text = Text_Text.Text;
    intl3 = intl5.intl;
    items1 = [metroImportAll(Text, obj3), tmp9Result];
    obj4 = obj2;
  } else {
    obj4 = { style: tmp7, children: items3 };
    const obj5 = { style: tmp.content, children: items2 };
    const obj6 = { variant: "body-sm/normal", color: "text-default", style: tmp.measure, onTextLayout: callback, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: content };
    items2 = [metroImportAll(Text_Text.Text, obj6), ];
    const Text2 = Text_Text.Text;
    const obj7 = { variant: "body-sm/normal", color: "text-default", lineClamp: 3, children: content };
    items2[1] = metroImportAll(Text2, obj7);
    items3 = [React4(metroRequire, obj5), , ];
    let tmp24Result = null;
    if (tmp5) {
      const Button = tmp25(5860).Button;
      const intl2 = tmp25(1114).intl;
      const string = intl2.string;
      const tmp19 = _modDef4454;
      const obj8 = {
        variant: "tertiary",
        size: "sm",
        text: string(tmp3 ? tmp19.nEMoeN : tmp19["W+la29"]),
        onPress() {
              return _undefined((arg0) => !arg0);
            }
      };
      tmp24Result = tmp24(Button, obj8);
    }
    items3[1] = tmp24Result;
    items3[2] = tmp9Result;
  }
  return React4(metroRequire, obj4);
}
function ConjureQueuedRowActions(steerable) {
  let closure_129_0;
  let intl3;
  let intl4;
  let items;
  let message;
  let obj3;
  ({ message, onAction: closure_129_0 } = steerable);
  steerable = steerable.steerable;
  const tmp = closure_11();
  const intl = intl5.intl;
  const stringResult = intl.string(_modDef4454.CXtLD2);
  const intl2 = intl5.intl;
  const stringResult1 = intl2.string(_modDef4454.urZwpN);
  let tmp9 = null;
  const obj = { style: tmp.actions, children: items };
  const tmp7 = React4;
  const tmp8 = metroRequire;
  if (steerable) {
    const obj2 = {
      variant: "secondary",
      size: "sm",
      text: stringResult,
      accessibilityLabel: intl3.formatToPlainString(_modDef4454["/te74h"], obj3),
      onPress() {
          return closure_1_0("steer");
        }
    };
    const Button = tmp2(5860).Button;
    intl3 = tmp2(1114).intl;
    obj3 = { action: stringResult, message };
    tmp9 = metroImportAll(Button, obj2);
  }
  items = [tmp9, ];
  const obj4 = {
    variant: "tertiary",
    size: "sm",
    text: stringResult1,
    accessibilityLabel: intl4.formatToPlainString(_modDef4454["/te74h"], { action: stringResult1, message }),
    onPress() {
      return closure_1_0("cancel");
    }
  };
  const Button2 = tmp2(5860).Button;
  intl4 = tmp2(1114).intl;
  items[1] = metroImportAll(Button2, obj4);
  return tmp7(tmp8, obj);
}
({ ScrollView: hasOwnProperty, View: metroRequire, StyleSheet } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
const ConjureQueuedSheet_str = "ConjureQueuedSheet";
let createStyles = createStyles_mod;
let obj = { scroller: { maxHeight: 360 }, item: obj2, divider: obj3, content: { alignSelf: "stretch" }, actions: obj4, measure: { position: "absolute", left: 0, right: 0, opacity: 0 } };
obj2 = { alignItems: "flex-start", gap: nativeDefault.space.PX_4, paddingVertical: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
obj4 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
let closure_11 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureQueuedSheet.tsx");

export default function ConjureQueuedSheet(projectId) {
  let BottomSheetTitleHeader;
  let closure_1;
  let intl;
  let obj5;
  let obj6;
  let steerable;
  projectId = projectId.projectId;
  let tmp = closure_11();
  let obj = projectId(19440);
  const conjureQueuedMessages = obj.useConjureQueuedMessages(projectId);
  let obj2 = projectId(504);
  const items = [UserStore];
  importDefault = obj2.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const obj3 = projectId(19440);
  dependencyMap = obj3.useConjureQueuedSteerable(projectId);
  let closure_3 = tmp4;
  const items1 = [tmp4];
  const effect = react.useEffect(() => {
    const tmp = closure_3;
    if (tmp) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(ConjureQueuedSheet_str);
    }
  }, items1);
  let tmp6 = null;
  if (0 !== conjureQueuedMessages.length) {
    const obj4 = { header: closure_8(BottomSheetTitleHeader, obj5), children: closure_8(closure_5, obj6) };
    const ActionSheet = tmp2(7794).ActionSheet;
    obj5 = { title: intl.string(_modDef4454.hzgPbZ) };
    BottomSheetTitleHeader = tmp2(7737).BottomSheetTitleHeader;
    intl = tmp2(1114).intl;
    obj6 = {
      style: tmp.scroller,
      nestedScrollEnabled: true,
      children: conjureQueuedMessages.map((content, index) => {
          let obj2;
          const obj = { content: content.content, divided: index > 0, steerable, onAction: obj2.queuedMessageActionHandler(projectId, content, closure_1) };
          obj2 = conjureQueuedMessage;
          return metroImportAll(ConjureQueuedRow, obj, content.render_id);
        })
    };
    tmp6 = closure_8(ActionSheet, obj4);
  }
  return tmp6;
};
export const CONJURE_QUEUED_SHEET_KEY = "ConjureQueuedSheet";
