// Module ID: 17783
// Function ID: 17784
// Name: showPushNotificationPromptModal
// Dependencies: [13449, 13767, 6188, 17784, 2121, 13452, 2]
// Exports: showPushNotificationPromptModal

// Module 17783 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13449 */;
import NUFConstants from "NUFConstants" /* 13767 */;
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
  obj.pushLazy(onComplete(2121)(17784, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13452);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
