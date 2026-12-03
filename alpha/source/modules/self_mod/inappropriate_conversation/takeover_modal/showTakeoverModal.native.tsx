// Module ID: 20250
// Function ID: 20251
// Name: showTakeoverModal
// Dependencies: [11467, 11474, 5719, 17598, 2123, 2]
// Exports: showTakeoverModal

// Module 20250 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import Constants from "Constants" /* 11467 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 11474 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2123);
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
    obj2.pushLazy(asyncRequire(17598, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
