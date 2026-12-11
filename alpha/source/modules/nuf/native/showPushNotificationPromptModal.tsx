// Module ID: 18220
// Function ID: 18221
// Name: showPushNotificationPromptModal
// Dependencies: [13381, 13706, 5806, 18221, 2125, 13388, 2]
// Exports: showPushNotificationPromptModal

// Module 18220 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13381 */;
import NUFConstants from "NUFConstants" /* 13706 */;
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
  obj.pushLazy(onComplete(2125)(18221, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13388);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
