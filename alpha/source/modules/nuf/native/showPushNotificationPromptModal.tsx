// Module ID: 18543
// Function ID: 18544
// Name: showPushNotificationPromptModal
// Dependencies: [13592, 13915, 5903, 15523, 2127, 13599, 2]
// Exports: showPushNotificationPromptModal

// Module 18543 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13592 */;
import NUFConstants from "NUFConstants" /* 13915 */;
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
  obj.pushLazy(onComplete(2127)(15523, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13599);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
