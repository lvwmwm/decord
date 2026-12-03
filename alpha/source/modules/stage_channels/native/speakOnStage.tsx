// Module ID: 11398
// Function ID: 11399
// Name: speakOnStage
// Dependencies: [5991, 7939, 5808, 7909, 2]
// Exports: default

// Module 11398 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5808 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 5991 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 7909 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7939 */;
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
