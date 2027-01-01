// Module ID: 12224
// Function ID: 12225
// Name: speakOnStage
// Dependencies: [6249, 8208, 6063, 8184, 2]
// Exports: default

// Module 12224 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 6063 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6249 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 8184 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8208 */;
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
