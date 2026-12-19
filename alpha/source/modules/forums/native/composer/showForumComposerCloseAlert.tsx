// Module ID: 11342
// Function ID: 11343
// Name: showForumComposerCloseAlert
// Dependencies: [2026, 5736, 5749, 5753, 1114, 2]
// Exports: default

// Module 11342 (showForumComposerCloseAlert)
import intl5 from "intl" /* 1114 */;
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2026 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import useAlertStore from "useAlertStore" /* 5749 */;
import AlertModal from "AlertModal" /* 5753 */;
import size from "module_2" /* 2 */;

let c3 = "forum-composer-close";
let result = size.fileFinishedImporting("modules/forums/native/composer/showForumComposerCloseAlert.tsx");

export default function showForumComposerCloseAlert(arg0) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let onCancel;
  let onConfirm;
  ({ onConfirm, onCancel } = arg0);
  const obj = KeyboardManagerUtils;
  const result = obj.dismissGlobalKeyboard();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.hideActionSheet();
  const obj3 = useAlertStore;
  obj3.dismissAlert(key);
  const obj4 = { key, title: intl.string(intl5.t.Fz1512), content: intl2.string(intl5.t.YBgepz), confirmText: intl3.string(intl5.t.Rnli6C), cancelText: intl4.string(intl5.t["3NnH6V"]), variant: "primary", onConfirm, onCancel, dismissable: true };
  const showConfirmModal = AlertModal.showConfirmModal;
  AlertModal;
  intl = intl5.intl;
  intl2 = intl5.intl;
  intl3 = intl5.intl;
  intl4 = intl5.intl;
  showConfirmModal(obj4);
};
export const FORUM_COMPOSER_CLOSE_ALERT_KEY = "forum-composer-close";
