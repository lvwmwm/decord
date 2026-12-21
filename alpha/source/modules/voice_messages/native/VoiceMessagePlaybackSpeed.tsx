// Module ID: 12251
// Function ID: 12252
// Name: VoiceMessagePlaybackSpeed
// Dependencies: [12252, 12253, 2]
// Exports: getIsVoiceMessagePlaybackSpeedEnabled, useIsVoiceMessagePlaybackSpeedEnabled

// Module 12251 (VoiceMessagePlaybackSpeed)
import react_nativeDefault from "react-native" /* 12252 */;
import MobileVoiceMessagePlaybackSpeedExperiment2 from "MobileVoiceMessagePlaybackSpeedExperiment" /* 12253 */;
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
