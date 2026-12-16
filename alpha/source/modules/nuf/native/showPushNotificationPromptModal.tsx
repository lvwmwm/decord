// Module ID: 18387
// Function ID: 18388
// Name: showPushNotificationPromptModal
// Dependencies: [13501, 13824, 5878, 18388, 2126, 13508, 2]
// Exports: showPushNotificationPromptModal

// Module 18387 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13501 */;
import NUFConstants from "NUFConstants" /* 13824 */;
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
  obj.pushLazy(onComplete(2126)(18388, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13508);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
