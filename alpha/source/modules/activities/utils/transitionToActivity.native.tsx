// Module ID: 10029
// Function ID: 10030
// Name: transitionToActivity
// Dependencies: [10030, 5178, 5511, 10031, 5249, 5472, 10036, 11946, 12476, 5899, 10040, 5764, 10075, 2]
// Exports: default

// Module 10029 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5249 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5511 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5899 */;
import ChannelCallStore from "ChannelCallStore" /* 10030 */;
import ChannelCallConstants from "ChannelCallConstants" /* 10031 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 10036 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 10040 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 10075 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11946 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12476 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5178 */;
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
