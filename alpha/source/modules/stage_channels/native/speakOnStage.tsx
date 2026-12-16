// Module ID: 11730
// Function ID: 11731
// Name: speakOnStage
// Dependencies: [6153, 8112, 5967, 8081, 2]
// Exports: default

// Module 11730 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5967 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6153 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 8081 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8112 */;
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
