// Module ID: 12208
// Function ID: 12209
// Name: VoiceMessagePlaybackSpeed
// Dependencies: [12209, 12210, 2]
// Exports: getIsVoiceMessagePlaybackSpeedEnabled, useIsVoiceMessagePlaybackSpeedEnabled

// Module 12208 (VoiceMessagePlaybackSpeed)
import react_nativeDefault from "react-native" /* 12209 */;
import MobileVoiceMessagePlaybackSpeedExperiment2 from "MobileVoiceMessagePlaybackSpeedExperiment" /* 12210 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/voice_messages/native/VoiceMessagePlaybackSpeed.tsx");

export function getIsVoiceMessagePlaybackSpeedEnabled(VoiceMessagesPlaybackManager) {
  const configurePlaybackRate = react_nativeDefault.configurePlaybackRate;
  let enabled = typeof configurePlaybackRate === "function";
  if (typeof configurePlaybackRate === "function") {
    const MobileVoiceMessagePlaybackSpeedExperiment = MobileVoiceMessagePlaybackSpeedExperiment2.MobileVoiceMessagePlaybackSpeedExperiment;
    const obj = { location: VoiceMessagesPlaybackManager };
    enabled = MobileVoiceMessagePlaybackSpeedExperiment.getConfig(obj).enabled;
  }
  return enabled;
}
export function useIsVoiceMessagePlaybackSpeedEnabled(MediaPlaybackPip) {
  const MobileVoiceMessagePlaybackSpeedExperiment = MobileVoiceMessagePlaybackSpeedExperiment2.MobileVoiceMessagePlaybackSpeedExperiment;
  const obj = { location: MediaPlaybackPip };
  const enabled = MobileVoiceMessagePlaybackSpeedExperiment.useConfig(obj).enabled;
  const configurePlaybackRate = react_nativeDefault.configurePlaybackRate;
  let tmp = typeof configurePlaybackRate === "function";
  if (typeof configurePlaybackRate === "function") {
    tmp = enabled;
  }
  return tmp;
}
