// Module ID: 20520
// Function ID: 20521
// Name: showTakeoverModal
// Dependencies: [11822, 11829, 5894, 18066, 2127, 2]
// Exports: showTakeoverModal

// Module 20520 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import Constants from "Constants" /* 11822 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 11829 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2127);
const TAKEOVER_MODAL_KEY = Constants.TAKEOVER_MODAL_KEY;
const result = size.fileFinishedImporting("modules/self_mod/inappropriate_conversation/takeover_modal/showTakeoverModal.native.tsx");

export function showTakeoverModal(arg0) {
  let channelId;
  let senderId;
  let warningId;
  let warningType;
  ({ warningId, warningType, senderId, channelId } = arg0);
  const obj = SelfModInappropriateConversationExperiment;
  const tmp2 = dependencyMap;
  if (obj.isEligibleForInappropriateConversationWarning({ location: "takeover-modal" })) {
    const obj3 = { warningId, warningType, senderId, channelId };
    const obj2 = ModalActionCreatorsDefault;
    obj2.pushLazy(asyncRequire(18066, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
