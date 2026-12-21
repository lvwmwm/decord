// Module ID: 18608
// Function ID: 18609
// Name: showPushNotificationPromptModal
// Dependencies: [13709, 14029, 5875, 15591, 2127, 13716, 2]
// Exports: showPushNotificationPromptModal

// Module 18608 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13709 */;
import NUFConstants from "NUFConstants" /* 14029 */;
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
  obj.pushLazy(onComplete(2127)(15591, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13716);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
