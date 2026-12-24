// Module ID: 16968
// Function ID: 16969
// Name: getVolumeForSound
// Dependencies: [2140, 5762, 5226, 2]
// Exports: default, getPerceptualSoundboardVolume

// Module 16968 (getVolumeForSound)
import UserSettings from "UserSettings" /* 5226 */;
import PerceptualVolumeUtils from "PerceptualVolumeUtils" /* 5762 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/soundboard/getVolumeForSound.tsx");

export default function getVolumeForSound(arg0, effectiveVolume) {
  let tmp = effectiveVolume;
  if (effectiveVolume === undefined) {
    const SoundboardSettings = UserSettings.SoundboardSettings;
    const setting = SoundboardSettings.getSetting();
    let num;
    if (setting != null) {
      num = setting.volume;
    }
    if (num == null) {
      num = 100;
    }
    tmp = num;
  }
  const obj = PerceptualVolumeUtils;
  const result = obj.amplitudeToPerceptual(tmp) / 100;
  return Math.min(arg0 * result * Math.min(MediaEngineStore.getOutputVolume() / 100, 1), 1);
};
export function getPerceptualSoundboardVolume(effectiveVolume) {
  let num = effectiveVolume;
  const amplitudeToPerceptual = PerceptualVolumeUtils.amplitudeToPerceptual;
  PerceptualVolumeUtils;
  if (effectiveVolume == null) {
    num = 100;
  }
  return amplitudeToPerceptual(num) / 100;
}
