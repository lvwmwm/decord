// Module ID: 11742
// Function ID: 11743
// Name: speakOnStage
// Dependencies: [6168, 8120, 5983, 8097, 2]
// Exports: default

// Module 11742 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5983 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6168 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 8097 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8120 */;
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
