// Module ID: 11054
// Function ID: 11055
// Name: ConjurePublishBlockedSheet
// Dependencies: [19, 17, 5835, 21, 5398, 575, 11051, 5834, 7876, 7817, 5925, 5939, 2]
// Exports: default

// Module 11054 (ConjurePublishBlockedSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import conjurePublishBlockedReason from "conjurePublishBlockedReason" /* 11051 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

let hasOwnProperty;
let metroRequire;
let obj2;
function ConjurePublishBlockedSheet(onConfirm) {
  let items;
  let obj3;
  let obj4;
  let override;
  let reason;
  let tmp6;
  let tmp7;
  onConfirm = onConfirm.onConfirm;
  ({ reason, override } = onConfirm);
  const tmp = closure_8();
  let obj = onConfirm(11051);
  const conjurePublishBlockedCopy = obj.getConjurePublishBlockedCopy(reason, override);
  const obj2 = { header: closure_5(onConfirm(7817).BottomSheetTitleHeader, obj3), children: tmp6(tmp7, obj4) };
  const ActionSheet = onConfirm(7876).ActionSheet;
  obj4 = { style: tmp.content, children: items };
  items = [, , ];
  obj3 = { title: conjurePublishBlockedCopy.title };
  const obj5 = { variant: "body-md/normal", color: "text-muted", children: conjurePublishBlockedCopy.body };
  items[0] = closure_5(onConfirm(5925).Text, obj5);
  const obj6 = {
    variant: "primary",
    text: conjurePublishBlockedCopy.action,
    onPress() {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(ConjurePublishBlockedSheet_str);
      if (onConfirm != null) {
        onConfirm();
      }
    }
  };
  items[1] = closure_5(onConfirm(5939).Button, obj6);
  let tmp5Result = null;
  const tmp2 = onConfirm;
  tmp6 = closure_6;
  tmp7 = View;
  if (null != conjurePublishBlockedCopy.cancel) {
    function close() {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(ConjurePublishBlockedSheet_str);
    }
    const obj7 = { variant: "secondary", text: conjurePublishBlockedCopy.cancel, onPress: close };
    tmp5Result = tmp5(tmp2(5939).Button, obj7);
  }
  items[2] = tmp5Result;
  return closure_5(ActionSheet, obj2);
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const ConjurePublishBlockedSheet_str = "ConjurePublishBlockedSheet";
let obj = { content: obj2 };
obj2 = { gap: nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishBlockedSheet.tsx");

export default function showConjurePublishBlockedSheet(reason, override, onConfirm) {
  let obj2;
  let str;
  const obj = { key: ConjurePublishBlockedSheet_str, content: hasOwnProperty(ConjurePublishBlockedSheet, obj2), stackingBehavior: str };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  obj2 = { reason, override, onConfirm };
  ActionSheetActionCreators;
  str = "replaceTopSheet";
  const tmp2 = ConjurePublishBlockedSheet_str;
  if (reason === conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_FAILED) {
    str = "replaceTopSheet";
    if (ActionSheetStore.getKey() !== tmp2) {
      str = "stack";
    }
  }
  showActionSheet(obj);
};
export const CONJURE_PUBLISH_BLOCKED_SHEET_KEY = "ConjurePublishBlockedSheet";
