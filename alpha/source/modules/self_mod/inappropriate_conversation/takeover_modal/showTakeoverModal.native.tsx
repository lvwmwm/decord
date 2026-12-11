// Module ID: 20262
// Function ID: 20263
// Name: showTakeoverModal
// Dependencies: [11702, 11709, 5806, 17871, 2125, 2]
// Exports: showTakeoverModal

// Module 20262 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import Constants from "Constants" /* 11702 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 11709 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2125);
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
    obj2.pushLazy(asyncRequire(17871, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
