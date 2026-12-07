// Module ID: 17296
// Function ID: 17297
// Name: SoundboardVolumeSetting
// Dependencies: [8417, 11776, 1113, 14368, 11756, 7637, 2]

// Module 17296 (SoundboardVolumeSetting)
import intl2 from "intl" /* 1113 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7637 */;
import SettingsConstants from "SettingsConstants" /* 8417 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 11756 */;
import SoundboardUtils from "SoundboardUtils" /* 14368 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.wQKOBb);
  },
  parent: MobileUserSettings.VOICE,
  maximum: 100,
  useValue: SoundboardUtils.getAmplitudinalSoundboardVolume,
  onValueChange(volume) {
    const updateUserSoundboardVolume = SoundboardActionCreators.updateUserSoundboardVolume;
    const items = [];
    SoundboardActionCreators;
    items[0] = AnalyticsLocationDefault.USER_SETTINGS;
    return updateUserSoundboardVolume(volume, items);
  }
};
const volumeSlider = SettingBuilders.createVolumeSlider(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/SoundboardVolumeSetting.tsx");

export default volumeSlider;
