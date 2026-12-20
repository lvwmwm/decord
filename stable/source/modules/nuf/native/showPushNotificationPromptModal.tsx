// Module ID: 18287
// Function ID: 18288
// Name: showPushNotificationPromptModal
// Dependencies: [13421, 13746, 5809, 18288, 2125, 13428, 2]
// Exports: showPushNotificationPromptModal

// Module 18287 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13421 */;
import NUFConstants from "NUFConstants" /* 13746 */;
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
  obj.pushLazy(onComplete(2125)(18288, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13428);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
