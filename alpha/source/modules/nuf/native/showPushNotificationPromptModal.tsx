// Module ID: 18391
// Function ID: 18392
// Name: showPushNotificationPromptModal
// Dependencies: [13503, 13826, 5878, 18392, 2126, 13510, 2]
// Exports: showPushNotificationPromptModal

// Module 18391 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13503 */;
import NUFConstants from "NUFConstants" /* 13826 */;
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
  obj.pushLazy(onComplete(2126)(18392, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13510);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
