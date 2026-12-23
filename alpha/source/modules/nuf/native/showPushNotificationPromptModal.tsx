// Module ID: 18725
// Function ID: 18726
// Name: showPushNotificationPromptModal
// Dependencies: [13828, 14148, 5973, 15710, 2128, 13835, 2]
// Exports: showPushNotificationPromptModal

// Module 18725 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13828 */;
import NUFConstants from "NUFConstants" /* 14148 */;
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
  obj.pushLazy(onComplete(2128)(15710, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13835);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
