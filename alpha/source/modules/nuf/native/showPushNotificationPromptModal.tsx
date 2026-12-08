// Module ID: 18151
// Function ID: 18152
// Name: showPushNotificationPromptModal
// Dependencies: [13314, 13642, 5758, 18152, 2124, 13321, 2]
// Exports: showPushNotificationPromptModal

// Module 18151 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13314 */;
import NUFConstants from "NUFConstants" /* 13642 */;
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
  obj.pushLazy(onComplete(2124)(18152, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13321);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
