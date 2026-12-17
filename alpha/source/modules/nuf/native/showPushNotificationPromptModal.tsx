// Module ID: 18430
// Function ID: 18431
// Name: showPushNotificationPromptModal
// Dependencies: [13569, 13892, 5894, 18431, 2127, 13576, 2]
// Exports: showPushNotificationPromptModal

// Module 18430 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13569 */;
import NUFConstants from "NUFConstants" /* 13892 */;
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
  obj.pushLazy(onComplete(2127)(18431, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13576);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
