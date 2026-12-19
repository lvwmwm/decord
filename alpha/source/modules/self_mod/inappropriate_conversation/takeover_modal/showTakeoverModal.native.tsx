// Module ID: 20561
// Function ID: 20562
// Name: showTakeoverModal
// Dependencies: [11997, 12004, 5875, 18241, 2127, 2]
// Exports: showTakeoverModal

// Module 20561 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import Constants from "Constants" /* 11997 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 12004 */;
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
    obj2.pushLazy(asyncRequire(18241, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
