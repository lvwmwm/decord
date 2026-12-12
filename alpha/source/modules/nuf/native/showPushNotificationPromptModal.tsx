// Module ID: 18279
// Function ID: 18280
// Name: showPushNotificationPromptModal
// Dependencies: [13414, 13739, 5809, 18280, 2125, 13421, 2]
// Exports: showPushNotificationPromptModal

// Module 18279 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13414 */;
import NUFConstants from "NUFConstants" /* 13739 */;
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
  obj.pushLazy(onComplete(2125)(18280, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13421);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
