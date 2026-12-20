// Module ID: 18603
// Function ID: 18604
// Name: showPushNotificationPromptModal
// Dependencies: [13664, 13984, 5875, 15586, 2127, 13671, 2]
// Exports: showPushNotificationPromptModal

// Module 18603 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13664 */;
import NUFConstants from "NUFConstants" /* 13984 */;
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
  obj.pushLazy(onComplete(2127)(15586, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13671);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
