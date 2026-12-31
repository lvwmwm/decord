// Module ID: 18834
// Function ID: 18835
// Name: showPushNotificationPromptModal
// Dependencies: [14013, 14327, 5974, 15885, 2128, 14020, 2]
// Exports: showPushNotificationPromptModal

// Module 18834 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 14013 */;
import NUFConstants from "NUFConstants" /* 14327 */;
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
  obj.pushLazy(onComplete(2128)(15885, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(14020);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
