// Module ID: 19676
// Function ID: 19677
// Name: ConjureMessageActionSheet
// Dependencies: [19, 21, 5977, 5834, 7868, 11176, 6116, 1114, 6134, 7876, 7878, 4499, 19677, 7106, 12599, 11261, 17694, 18405, 2]
// Exports: openMessageAuthorProfile, showConjureMessageActions

// Module 19676 (ConjureMessageActionSheet)
import intl7 from "intl" /* 1114 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5977 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import CopyIcon from "CopyIcon" /* 6134 */;
import ClipboardUtils from "ClipboardUtils" /* 7868 */;
import conjureDeepLinks from "conjureDeepLinks" /* 11176 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

let closure_4;
let hasOwnProperty;
let metroRequire;
function ConjureMessageActionSheet(content) {
  let Icon;
  let Icon2;
  let Icon3;
  let Icon4;
  let Icon5;
  let Icon6;
  let Icon7;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items5;
  let obj11;
  let obj13;
  let obj15;
  let obj3;
  let obj5;
  let obj7;
  let obj9;
  content = content.content;
  const userId = content.userId;
  const onReply = content.onReply;
  const onQueuedAction = content.onQueuedAction;
  const onRestoreVersion = content.onRestoreVersion;
  const onViewTrace = content.onViewTrace;
  const items = [onReply];
  const items1 = [content];
  const callback = onQueuedAction.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(c7);
    if (onReply != null) {
      onReply();
    }
  }, items);
  const items2 = [userId];
  const callback1 = onQueuedAction.useCallback(() => {
    let intl;
    const copy = ClipboardUtils.copy;
    ClipboardUtils;
    const obj = conjureDeepLinks;
    copy(obj.stripConjureDeepLinks(content));
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.hideActionSheet(c7);
    const obj3 = { text: intl.string(intl7.t.mGZ66D), icon: CopyIcon.CopyIcon };
    const open = ToastActionCreatorsDefault.open;
    ToastActionCreatorsDefault;
    intl = intl7.intl;
    open("CONJURE_MESSAGE_COPIED", obj3);
  }, items1);
  const items3 = [onRestoreVersion];
  const callback2 = onQueuedAction.useCallback(() => {
    if (null != userId) {
      const obj = { userId: tmp };
      showUserProfileActionSheetDefault(obj);
    }
  }, items2);
  const items4 = [onViewTrace];
  const callback3 = onQueuedAction.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(c7);
    if (onRestoreVersion != null) {
      onRestoreVersion();
    }
  }, items3);
  const callback4 = onQueuedAction.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(c7);
    if (onViewTrace != null) {
      onViewTrace();
    }
  }, items4);
  const ActionSheet = content(onReply[9]).ActionSheet;
  let tmp9Result = null;
  const Group = content(onReply[10]).ActionSheetRow.Group;
  if (null != onQueuedAction) {
    let obj = { children: items5 };
    let obj2 = {
      label: intl.string(userId(onReply[11]).CXtLD2),
      icon: onRestoreVersion(Icon, obj3),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(c7);
          if (onQueuedAction != null) {
            tmp2("steer");
          }
        }
    };
    const ActionSheetRow = tmp7(tmp8[10]).ActionSheetRow;
    intl = tmp7(tmp8[7]).intl;
    obj3 = { IconComponent: content(onReply[12]).DoubleChevronSmallRightIcon };
    Icon = tmp7(tmp8[10]).ActionSheetRow.Icon;
    items5 = [onRestoreVersion(ActionSheetRow, obj2), ];
    const obj4 = {
      label: intl2.string(userId(onReply[11]).urZwpN),
      icon: onRestoreVersion(Icon2, obj5),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(c7);
          if (onQueuedAction != null) {
            tmp2("cancel");
          }
        }
    };
    const ActionSheetRow2 = tmp7(tmp8[10]).ActionSheetRow;
    intl2 = tmp7(tmp8[7]).intl;
    obj5 = { IconComponent: content(onReply[13]).XSmallIcon };
    Icon2 = tmp7(tmp8[10]).ActionSheetRow.Icon;
    items5[1] = onRestoreVersion(ActionSheetRow2, obj4);
    tmp9Result = tmp9(onViewTrace, obj);
  }
  const items6 = [tmp9Result, , , , , ];
  let tmp6Result = null;
  if (null != onReply) {
    const obj6 = { label: intl3.string(content(onReply[7]).t["5IEsGx"]), icon: onRestoreVersion(Icon3, obj7), onPress: callback };
    const ActionSheetRow3 = tmp7(tmp8[10]).ActionSheetRow;
    intl3 = tmp7(tmp8[7]).intl;
    obj7 = { IconComponent: content(onReply[14]).ArrowAngleLeftUpIcon };
    Icon3 = tmp7(tmp8[10]).ActionSheetRow.Icon;
    tmp6Result = tmp6(ActionSheetRow3, obj6);
  }
  items6[1] = tmp6Result;
  let tmp6Result5 = null;
  if ("" !== content) {
    const obj8 = { label: intl6.string(content(onReply[7]).t.JrGD7E), icon: onRestoreVersion(Icon7, obj9), onPress: callback1 };
    const ActionSheetRow7 = tmp7(tmp8[10]).ActionSheetRow;
    intl6 = tmp7(tmp8[7]).intl;
    obj9 = { IconComponent: content(onReply[8]).CopyIcon };
    Icon7 = tmp7(tmp8[10]).ActionSheetRow.Icon;
    tmp6Result5 = tmp6(ActionSheetRow7, obj8);
  }
  items6[2] = tmp6Result5;
  let tmp6Result6 = null;
  if (null != userId) {
    const obj10 = { label: intl4.string(content(onReply[7]).t.iXAna6), icon: onRestoreVersion(Icon4, obj11), onPress: callback2 };
    const ActionSheetRow4 = tmp7(tmp8[10]).ActionSheetRow;
    intl4 = tmp7(tmp8[7]).intl;
    obj11 = { IconComponent: content(onReply[15]).UserIcon };
    Icon4 = tmp7(tmp8[10]).ActionSheetRow.Icon;
    tmp6Result6 = tmp6(ActionSheetRow4, obj10);
  }
  items6[3] = tmp6Result6;
  let tmp6Result7 = null;
  if (null != onRestoreVersion) {
    const obj12 = { label: intl5.string(userId(onReply[11]).H8Jfhu), icon: onRestoreVersion(Icon5, obj13), onPress: callback3 };
    const ActionSheetRow5 = tmp7(tmp8[10]).ActionSheetRow;
    intl5 = tmp7(tmp8[7]).intl;
    obj13 = { IconComponent: content(onReply[16]).UndoIcon };
    Icon5 = tmp7(tmp8[10]).ActionSheetRow.Icon;
    tmp6Result7 = tmp6(ActionSheetRow5, obj12);
  }
  items6[4] = tmp6Result7;
  let tmp6Result8 = null;
  if (null != onViewTrace) {
    const obj14 = { label: "View Trace", icon: onRestoreVersion(Icon6, obj15), onPress: callback4 };
    const ActionSheetRow6 = tmp7(tmp8[10]).ActionSheetRow;
    obj15 = { IconComponent: content(onReply[17]).BugIcon };
    Icon6 = tmp7(tmp8[10]).ActionSheetRow.Icon;
    tmp6Result8 = tmp6(ActionSheetRow6, obj14);
  }
  items6[5] = tmp6Result8;
  const obj16 = { children: closure_6(Group, { hasIcons: true, children: items6 }) };
  return onRestoreVersion(ActionSheet, obj16);
}
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: metroRequire } = Fragment);
let c7 = "conjure-message-actions";
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMessageActionSheet.tsx");

export const CONJURE_MESSAGE_SHEET_KEY = "conjure-message-actions";
export function openMessageAuthorProfile(id) {
  const obj = { userId: id };
  showUserProfileActionSheetDefault(obj);
}
export function showConjureMessageActions(arg0) {
  let obj2;
  const obj = { content: React3(ConjureMessageActionSheet, obj2), key };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  obj2 = {};
  ActionSheetActionCreators;
  const merged = Object.assign(arg0);
  showActionSheet(obj);
}
