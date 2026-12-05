// Module ID: 9848
// Function ID: 9849
// Name: transitionToActivity
// Dependencies: [9849, 5034, 5384, 9850, 5107, 5362, 9855, 11694, 12144, 5750, 9859, 5616, 9894, 2]
// Exports: default

// Module 9848 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5107 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5384 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5750 */;
import ChannelCallStore from "ChannelCallStore" /* 9849 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9850 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9855 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9859 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9894 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11694 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12144 */;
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
