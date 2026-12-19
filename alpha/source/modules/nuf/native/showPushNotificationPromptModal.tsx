// Module ID: 18600
// Function ID: 18601
// Name: showPushNotificationPromptModal
// Dependencies: [13663, 13983, 5875, 15583, 2127, 13670, 2]
// Exports: showPushNotificationPromptModal

// Module 18600 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13663 */;
import NUFConstants from "NUFConstants" /* 13983 */;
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
  obj.pushLazy(onComplete(2127)(15583, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13670);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
