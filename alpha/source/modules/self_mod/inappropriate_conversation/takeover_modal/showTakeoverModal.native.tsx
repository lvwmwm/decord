// Module ID: 19704
// Function ID: 19705
// Name: showTakeoverModal
// Dependencies: [11829, 11522, 6130, 17373, 2120, 2]
// Exports: showTakeoverModal

// Module 19704 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6130 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 11522 */;
import Constants from "Constants" /* 11829 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2120);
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
    obj2.pushLazy(asyncRequire(17373, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
