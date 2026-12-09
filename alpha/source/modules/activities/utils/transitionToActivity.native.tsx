// Module ID: 9871
// Function ID: 9872
// Name: transitionToActivity
// Dependencies: [9872, 5052, 5401, 9873, 5125, 5379, 9878, 11772, 12226, 5768, 9882, 5634, 9917, 2]
// Exports: default

// Module 9871 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5125 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5379 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5401 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5768 */;
import ChannelCallStore from "ChannelCallStore" /* 9872 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9873 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9878 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9882 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9917 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11772 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12226 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5052 */;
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
