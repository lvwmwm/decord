// Module ID: 18723
// Function ID: 18724
// Name: showPushNotificationPromptModal
// Dependencies: [13826, 14146, 5971, 15708, 2128, 13833, 2]
// Exports: showPushNotificationPromptModal

// Module 18723 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13826 */;
import NUFConstants from "NUFConstants" /* 14146 */;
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
  obj.pushLazy(onComplete(2128)(15708, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13833);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
