// Module ID: 18013
// Function ID: 18014
// Name: showPushNotificationPromptModal
// Dependencies: [13201, 13529, 5783, 18014, 2124, 13208, 2]
// Exports: showPushNotificationPromptModal

// Module 18013 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13201 */;
import NUFConstants from "NUFConstants" /* 13529 */;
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
  obj.pushLazy(onComplete(2124)(18014, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13208);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
