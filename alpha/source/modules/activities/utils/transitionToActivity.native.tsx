// Module ID: 10121
// Function ID: 10122
// Name: transitionToActivity
// Dependencies: [10122, 5249, 5582, 10123, 5320, 5543, 10128, 11257, 11264, 5970, 10132, 5835, 10167, 2]
// Exports: default

// Module 10121 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5320 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5582 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5970 */;
import ChannelCallStore from "ChannelCallStore" /* 10122 */;
import ChannelCallConstants from "ChannelCallConstants" /* 10123 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 10128 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 10132 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 10167 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11257 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 11264 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5249 */;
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
