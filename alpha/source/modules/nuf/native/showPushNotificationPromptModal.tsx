// Module ID: 18137
// Function ID: 18138
// Name: showPushNotificationPromptModal
// Dependencies: [13304, 13632, 5755, 18138, 2124, 13311, 2]
// Exports: showPushNotificationPromptModal

// Module 18137 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13304 */;
import NUFConstants from "NUFConstants" /* 13632 */;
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
  obj.pushLazy(onComplete(2124)(18138, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13311);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
