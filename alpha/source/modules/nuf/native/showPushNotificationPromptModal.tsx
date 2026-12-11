// Module ID: 18241
// Function ID: 18242
// Name: showPushNotificationPromptModal
// Dependencies: [13398, 13723, 5809, 18242, 2125, 13405, 2]
// Exports: showPushNotificationPromptModal

// Module 18241 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13398 */;
import NUFConstants from "NUFConstants" /* 13723 */;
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
  obj.pushLazy(onComplete(2125)(18242, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13405);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
