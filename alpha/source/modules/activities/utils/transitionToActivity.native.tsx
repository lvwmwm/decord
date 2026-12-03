// Module ID: 9813
// Function ID: 9814
// Name: transitionToActivity
// Dependencies: [9814, 5002, 5352, 9815, 5075, 5330, 9820, 11574, 12024, 5715, 9824, 5581, 9859, 2]
// Exports: default

// Module 9813 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5075 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5330 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5352 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5715 */;
import ChannelCallStore from "ChannelCallStore" /* 9814 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9815 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9820 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9824 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9859 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11574 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12024 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5002 */;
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
