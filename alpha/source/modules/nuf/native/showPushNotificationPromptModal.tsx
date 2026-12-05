// Module ID: 18096
// Function ID: 18097
// Name: showPushNotificationPromptModal
// Dependencies: [13260, 13588, 5754, 18097, 2124, 13267, 2]
// Exports: showPushNotificationPromptModal

// Module 18096 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13260 */;
import NUFConstants from "NUFConstants" /* 13588 */;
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
  obj.pushLazy(onComplete(2124)(18097, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13267);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
