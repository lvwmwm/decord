// Module ID: 20113
// Function ID: 20114
// Name: ageGateNavigationCallbacks
// Dependencies: [5221, 1096, 1071, 5857, 6582, 5757, 1258, 2]
// Exports: generateOnBack, onGateClose, renderHeaderTitle

// Module 20113 (ageGateNavigationCallbacks)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import AgeGateModalActionCreators from "AgeGateModalActionCreators" /* 5857 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6582 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5221 */;
import AgeGateConstants from "AgeGateConstants" /* 1096 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
({ AgeGateAnalyticAction: closure_4, AgeGateSource: hasOwnProperty } = AgeGateConstants);
const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/age_gate/native/components/ageGateNavigationCallbacks.tsx");

export function generateOnBack(source) {
  if (constants2.NSFW_SERVER_INVITE !== source) {
    if (constants2.NSFW_SERVER_INVITE_EMBED !== source) {
      if (constants2.JOIN_LARGE_GUILD_UNDERAGE !== source) {
        if (constants2.ACCESS_LARGE_GUILD_UNDERAGE !== source) {
          if (constants2.LARGE_GUILD !== source) {
            if (constants2.NSFW_SERVER !== source) {
              if (constants2.NSFW_CHANNEL === source) {
                return () => {
                  const guildId = SelectedGuildStore.getGuildId();
                  if (null != guildId) {
                    const obj = GuildActionCreatorsDefault;
                    obj.nsfwReturnToSafety(guildId);
                  }
                  const obj2 = AgeGateModalActionCreators;
                  obj2.closeAgeGateModal(source);
                };
              } else if (constants2.NSFW_VOICE_CHANNEL === source) {
                return () => {
                  const obj = ModalActionCreatorsDefault;
                  obj.popAll();
                  const obj2 = AnalyticsUtilsDefault;
                  const obj3 = { source, action: constants.AGE_GATE_CLOSE };
                  obj2.track(AnalyticEvents.AGE_GATE_ACTION, obj3);
                };
              } else {
                return constants2.FAMILY_CENTER === source ? (() => {
                  const obj = AgeGateModalActionCreators;
                  obj.closeAgeGateModal(source);
                }) : undefined;
              }
            }
          }
        }
      }
      return () => {
        const guildId = SelectedGuildStore.getGuildId();
        if (null != guildId) {
          const obj = GuildActionCreatorsDefault;
          obj.nsfwReturnToSafety(guildId);
        }
        const obj2 = AgeGateModalActionCreators;
        obj2.closeAgeGateModal(source);
        const obj3 = ModalActionCreatorsDefault;
        obj3.popAll();
      };
    }
  }
  return () => {
    const obj = AgeGateModalActionCreators;
    obj.closeAgeGateModal(source);
  };
}
export function onGateClose() {
  const obj = AgeGateModalActionCreators;
  obj.closeAgeGateModal();
}
export function renderHeaderTitle() {
  return null;
}
