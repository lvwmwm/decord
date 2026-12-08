// Module ID: 20158
// Function ID: 20159
// Name: showTakeoverModal
// Dependencies: [11633, 11640, 5758, 17804, 2124, 2]
// Exports: showTakeoverModal

// Module 20158 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import Constants from "Constants" /* 11633 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 11640 */;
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
    obj2.pushLazy(asyncRequire(17804, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
