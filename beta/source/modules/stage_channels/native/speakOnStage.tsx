// Module ID: 11553
// Function ID: 11554
// Name: speakOnStage
// Dependencies: [6029, 7975, 5844, 7945, 2]
// Exports: default

// Module 11553 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5844 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6029 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 7945 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7975 */;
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
