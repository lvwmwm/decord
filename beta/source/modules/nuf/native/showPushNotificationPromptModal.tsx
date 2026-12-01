// Module ID: 17727
// Function ID: 17728
// Name: showPushNotificationPromptModal
// Dependencies: [13391, 13709, 6131, 17728, 2121, 13394, 2]
// Exports: showPushNotificationPromptModal

// Module 17727 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13391 */;
import NUFConstants from "NUFConstants" /* 13709 */;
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
  obj.pushLazy(onComplete(2121)(17728, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13394);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
