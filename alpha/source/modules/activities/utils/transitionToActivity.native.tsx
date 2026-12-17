// Module ID: 10013
// Function ID: 10014
// Name: transitionToActivity
// Dependencies: [10014, 5166, 5509, 10015, 5237, 5487, 10020, 11925, 12446, 5890, 10024, 5755, 10059, 2]
// Exports: default

// Module 10013 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5237 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5487 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5509 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5890 */;
import ChannelCallStore from "ChannelCallStore" /* 10014 */;
import ChannelCallConstants from "ChannelCallConstants" /* 10015 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 10020 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 10024 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 10059 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11925 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12446 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5166 */;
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
