// Module ID: 17899
// Function ID: 17900
// Name: SoundboardVolumeSetting
// Dependencies: [8661, 12393, 1114, 14944, 12372, 7862, 2]

// Module 17899 (SoundboardVolumeSetting)
import intl2 from "intl" /* 1114 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7862 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 12372 */;
import SoundboardUtils from "SoundboardUtils" /* 14944 */;
import SettingBuilders from "SettingBuilders" /* 12393 */;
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
