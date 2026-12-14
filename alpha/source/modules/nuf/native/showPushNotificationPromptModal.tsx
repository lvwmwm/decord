// Module ID: 18286
// Function ID: 18287
// Name: showPushNotificationPromptModal
// Dependencies: [13420, 13745, 5809, 18287, 2125, 13427, 2]
// Exports: showPushNotificationPromptModal

// Module 18286 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13420 */;
import NUFConstants from "NUFConstants" /* 13745 */;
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
  obj.pushLazy(onComplete(2125)(18287, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13427);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
