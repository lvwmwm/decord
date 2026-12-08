// Module ID: 11562
// Function ID: 11563
// Name: speakOnStage
// Dependencies: [6032, 7979, 5847, 7949, 2]
// Exports: default

// Module 11562 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5847 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6032 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 7949 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7979 */;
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
