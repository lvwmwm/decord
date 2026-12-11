// Module ID: 9906
// Function ID: 9907
// Name: transitionToActivity
// Dependencies: [9907, 5086, 5435, 9908, 5159, 5413, 9913, 11810, 12269, 5802, 9917, 5668, 9952, 2]
// Exports: default

// Module 9906 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5159 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5413 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5435 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5802 */;
import ChannelCallStore from "ChannelCallStore" /* 9907 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9908 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9913 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9917 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9952 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11810 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12269 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5086 */;
import size from "module_2" /* 2 */;

const setVoiceChatDrawerState = ChannelCallStore.setVoiceChatDrawerState;
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const VoiceChatDrawerState = ChannelCallConstants.VoiceChatDrawerState;
let result = size.fileFinishedImporting("modules/activities/utils/transitionToActivity.native.tsx");

export default function transitionToActivity(arg0, _location) {
  const obj = embeddedActivityLocationUtils;
  const embeddedActivityLocationChannelId = obj.getEmbeddedActivityLocationChannelId(_location);
  if (null != embeddedActivityLocationChannelId) {
    const tmpResult = NavigationRouteUtils;
    const isModalOpenResult = tmpResult.isModalOpen(ChannelCallModalDefault);
    const tmp4 = !isModalOpenResult && isVoiceEmbeddedActivityDefault(embeddedActivityLocationChannelId);
    if (tmp4) {
      openChannelCallModalForChannelIdDefault(embeddedActivityLocationChannelId);
    }
    const selfEmbeddedActivityForLocation = EmbeddedActivitiesStore.getSelfEmbeddedActivityForLocation(_location);
    if (null != selfEmbeddedActivityForLocation) {
      if (isVoiceEmbeddedActivityDefault(embeddedActivityLocationChannelId)) {
        const selectParticipant = ChannelRTCActionCreatorsDefault.selectParticipant;
        ChannelRTCActionCreatorsDefault;
        const obj2 = { applicationId: null, instanceId: null };
        ({ applicationId: obj4.applicationId, compositeInstanceId: obj4.instanceId } = selfEmbeddedActivityForLocation);
        const tmpResult3 = ChannelRTCParticipants;
        const participant = selectParticipant(embeddedActivityLocationChannelId, tmpResult3.getEmbeddedActivityParticipantId(obj2));
        const tmp16Result2 = ActionSheetActionCreatorsDefault;
        tmp16Result2.hideActionSheet();
        setVoiceChatDrawerState(embeddedActivityLocationChannelId, VoiceChatDrawerState.CLOSED);
      } else {
        const tmpResult4 = EmbeddedActivitiesActionCreators;
        const result = tmpResult4.updateActivityPanelMode(ActivityPanelModes.PANEL);
      }
    }
  }
};
