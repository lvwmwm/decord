// Module ID: 11960
// Function ID: 11961
// Name: speakOnStage
// Dependencies: [6150, 8107, 5964, 8083, 2]
// Exports: default

// Module 11960 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5964 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6150 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 8083 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8107 */;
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
