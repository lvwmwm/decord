// Module ID: 11465
// Function ID: 11466
// Name: speakOnStage
// Dependencies: [6055, 8004, 5872, 7974, 2]
// Exports: default

// Module 11465 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5872 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6055 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 7974 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8004 */;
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
