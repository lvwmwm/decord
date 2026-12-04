// Module ID: 11822
// Function ID: 11823
// Name: speakOnStage
// Dependencies: [6912, 7928, 6886, 7897, 2]
// Exports: default

// Module 11822 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 6886 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6912 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 7897 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7928 */;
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
