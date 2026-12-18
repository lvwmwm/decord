// Module ID: 11763
// Function ID: 11764
// Name: speakOnStage
// Dependencies: [6178, 8135, 5992, 8111, 2]
// Exports: default

// Module 11763 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5992 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6178 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 8111 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8135 */;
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
