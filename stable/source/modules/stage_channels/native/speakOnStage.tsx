// Module ID: 11555
// Function ID: 11556
// Name: speakOnStage
// Dependencies: [6031, 7977, 5846, 7947, 2]
// Exports: default

// Module 11555 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5846 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6031 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 7947 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7977 */;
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
