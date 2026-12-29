// Module ID: 18760
// Function ID: 18761
// Name: showPushNotificationPromptModal
// Dependencies: [13906, 14226, 5974, 15781, 2128, 13913, 2]
// Exports: showPushNotificationPromptModal

// Module 18760 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13906 */;
import NUFConstants from "NUFConstants" /* 14226 */;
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
  obj.pushLazy(onComplete(2128)(15781, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13913);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
