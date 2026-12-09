// Module ID: 18175
// Function ID: 18176
// Name: showPushNotificationPromptModal
// Dependencies: [13338, 13666, 5772, 18176, 2125, 13345, 2]
// Exports: showPushNotificationPromptModal

// Module 18175 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13338 */;
import NUFConstants from "NUFConstants" /* 13666 */;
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
  obj.pushLazy(onComplete(2125)(18176, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13345);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
