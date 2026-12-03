// Module ID: 17948
// Function ID: 17949
// Name: showPushNotificationPromptModal
// Dependencies: [13133, 13462, 5719, 17949, 2123, 13140, 2]
// Exports: showPushNotificationPromptModal

// Module 17948 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13133 */;
import NUFConstants from "NUFConstants" /* 13462 */;
import size from "module_2" /* 2 */;

const PermissionStateType = PushNotificationPermissionStore.PermissionStateType;
let closure_4 = NUFConstants.NUF_NOTIFICATION_MODAL_KEY;
let result = size.fileFinishedImporting("modules/nuf/native/showPushNotificationPromptModal.tsx");

export function showPushNotificationPromptModal(onComplete) {
  onComplete = onComplete.onComplete;
  let obj = ModalActionCreatorsDefault;
  const obj2 = {
    onComplete: function closeModal() {
      const obj = ModalActionCreatorsDefault;
      obj.popWithKey(closure_4);
      onComplete();
    }
  };
  obj.pushLazy(onComplete(2123)(17949, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13140);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
