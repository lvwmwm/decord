// Module ID: 20604
// Function ID: 20605
// Name: showTakeoverModal
// Dependencies: [11843, 11850, 5903, 18184, 2127, 2]
// Exports: showTakeoverModal

// Module 20604 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import Constants from "Constants" /* 11843 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 11850 */;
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
    obj2.pushLazy(asyncRequire(18184, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
