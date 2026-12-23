// Module ID: 12076
// Function ID: 12077
// Name: speakOnStage
// Dependencies: [6248, 8207, 6062, 8183, 2]
// Exports: default

// Module 12076 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 6062 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6248 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 8183 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8207 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/stage_channels/native/speakOnStage.tsx");

export default function speakOnStage(id) {
  const obj = useStageSpeakingForCurrentUser;
  if (obj.shouldAgeVerifyToSpeakForCurrentUser(id.id)) {
    const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.STAGE_CHANNEL_RAISE_HAND };
    const showAgeVerificationGetStartedModal = AgeVerificationActionCreatorsDefault.showAgeVerificationGetStartedModal;
    AgeVerificationActionCreatorsDefault;
    const result = showAgeVerificationGetStartedModal(obj2);
  } else {
    const tmpResult = StageChannelActionCreators;
    const result1 = tmpResult.audienceAckRequestToSpeak(id, false);
  }
};
