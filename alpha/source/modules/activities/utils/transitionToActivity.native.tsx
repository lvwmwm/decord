// Module ID: 9855
// Function ID: 9856
// Name: transitionToActivity
// Dependencies: [9856, 5037, 5387, 9857, 5110, 5365, 9862, 11740, 12191, 5754, 9866, 5620, 9901, 2]
// Exports: default

// Module 9855 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5110 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5365 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5387 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5754 */;
import ChannelCallStore from "ChannelCallStore" /* 9856 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9857 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9862 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9866 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9901 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11740 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12191 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5037 */;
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
