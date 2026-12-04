// Module ID: 9876
// Function ID: 9877
// Name: transitionToActivity
// Dependencies: [9877, 5066, 5416, 9878, 5139, 5394, 9883, 11641, 12091, 5779, 9887, 5645, 9922, 2]
// Exports: default

// Module 9876 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5139 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5416 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5779 */;
import ChannelCallStore from "ChannelCallStore" /* 9877 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9878 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9883 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9887 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9922 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11641 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12091 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5066 */;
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
