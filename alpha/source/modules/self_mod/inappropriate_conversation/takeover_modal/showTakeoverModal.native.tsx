// Module ID: 20761
// Function ID: 20762
// Name: showTakeoverModal
// Dependencies: [12260, 12267, 5974, 18460, 2128, 2]
// Exports: showTakeoverModal

// Module 20761 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import Constants from "Constants" /* 12260 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 12267 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2128);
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
    obj2.pushLazy(asyncRequire(18460, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
