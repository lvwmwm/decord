// Module ID: 9917
// Function ID: 9918
// Name: transitionToActivity
// Dependencies: [9918, 5090, 5439, 9919, 5163, 5417, 9924, 11822, 12286, 5805, 9928, 5671, 9963, 2]
// Exports: default

// Module 9917 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5163 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5439 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5805 */;
import ChannelCallStore from "ChannelCallStore" /* 9918 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9919 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9924 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9928 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9963 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11822 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12286 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5090 */;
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
