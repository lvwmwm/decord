// Module ID: 11516
// Function ID: 11517
// Name: speakOnStage
// Dependencies: [6028, 7974, 5843, 7944, 2]
// Exports: default

// Module 11516 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5843 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6028 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 7944 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7974 */;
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
