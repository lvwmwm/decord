// Module ID: 20145
// Function ID: 20146
// Name: showTakeoverModal
// Dependencies: [11624, 11631, 5755, 17790, 2124, 2]
// Exports: showTakeoverModal

// Module 20145 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import Constants from "Constants" /* 11624 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 11631 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2124);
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
    obj2.pushLazy(asyncRequire(17790, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
