// Module ID: 5588
// Function ID: 5589
// Name: AudioSettingsUtils
// Dependencies: [1081, 5451, 5589, 5590, 2]
// Exports: coerceAudioContextForProto, snapVolumeToDefault

// Module 5588 (AudioSettingsUtils)
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import BaseConnectionEvent from "BaseConnectionEvent" /* 5451 */;
import PerceptualVolumeUtils from "PerceptualVolumeUtils" /* 5590 */;
import size from "module_2" /* 2 */;

const constants = UserSettingsConstants.ProtoAudioSettingsContextTypes;
let result = size.fileFinishedImporting("modules/user_settings/voice/AudioSettingsUtils.tsx");

export function snapVolumeToDefault(effectiveVolume, DEFAULT) {
  let USER;
  if (DEFAULT === BaseConnectionEvent.MediaEngineContextTypes.STREAM) {
    USER = tmp(5589).AudioSettingsDefaultVolumes.STREAM;
  } else {
    USER = tmp(5589).AudioSettingsDefaultVolumes.USER;
  }
  let tmp3 = effectiveVolume;
  const tmpResult = PerceptualVolumeUtils;
  const result = tmpResult.amplitudeToPerceptual(USER);
  const tmpResult2 = PerceptualVolumeUtils;
  if (abs(result - tmpResult2.amplitudeToPerceptual(effectiveVolume)) < 1) {
    tmp3 = USER;
  }
  return tmp3;
}
export function coerceAudioContextForProto(arg0) {
  if (BaseConnectionEvent.MediaEngineContextTypes.DEFAULT === arg0) {
    return constants.USER;
  } else if (BaseConnectionEvent.MediaEngineContextTypes.STREAM === arg0) {
    return constants.STREAM;
  }
}
