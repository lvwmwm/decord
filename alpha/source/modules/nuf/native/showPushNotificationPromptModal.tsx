// Module ID: 18011
// Function ID: 18012
// Name: showPushNotificationPromptModal
// Dependencies: [13200, 13528, 5783, 18012, 2124, 13207, 2]
// Exports: showPushNotificationPromptModal

// Module 18011 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13200 */;
import NUFConstants from "NUFConstants" /* 13528 */;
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
  obj.pushLazy(onComplete(2124)(18012, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13207);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
