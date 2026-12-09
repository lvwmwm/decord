// Module ID: 9849
// Function ID: 9850
// Name: transitionToActivity
// Dependencies: [9850, 5034, 5384, 9851, 5107, 5362, 9856, 11731, 12181, 5751, 9860, 5617, 9895, 2]
// Exports: default

// Module 9849 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5107 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5384 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5751 */;
import ChannelCallStore from "ChannelCallStore" /* 9850 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9851 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9856 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9860 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9895 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11731 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12181 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5034 */;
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
