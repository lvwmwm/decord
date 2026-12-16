// Module ID: 10003
// Function ID: 10004
// Name: transitionToActivity
// Dependencies: [10004, 5161, 5503, 10005, 5232, 5481, 10010, 11915, 12435, 5874, 10014, 5740, 10049, 2]
// Exports: default

// Module 10003 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5232 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5503 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5874 */;
import ChannelCallStore from "ChannelCallStore" /* 10004 */;
import ChannelCallConstants from "ChannelCallConstants" /* 10005 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 10010 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 10014 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 10049 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11915 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12435 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5161 */;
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
