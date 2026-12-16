// Module ID: 18138
// Function ID: 18139
// Name: showPushNotificationPromptModal
// Dependencies: [13306, 13634, 5757, 18139, 2124, 13313, 2]
// Exports: showPushNotificationPromptModal

// Module 18138 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13306 */;
import NUFConstants from "NUFConstants" /* 13634 */;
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
  obj.pushLazy(onComplete(2124)(18139, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13313);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
