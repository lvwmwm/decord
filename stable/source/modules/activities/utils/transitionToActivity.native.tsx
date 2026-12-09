// Module ID: 10067
// Function ID: 10068
// Name: transitionToActivity
// Dependencies: [10068, 4949, 5727, 10069, 5022, 5277, 10074, 5748, 12365, 6187, 7000, 5315, 10106, 2]
// Exports: default

// Module 10067 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5022 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5277 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5727 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 5748 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 6187 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 7000 */;
import ChannelCallStore from "ChannelCallStore" /* 10068 */;
import ChannelCallConstants from "ChannelCallConstants" /* 10069 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 10074 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 10106 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12365 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 4949 */;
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
