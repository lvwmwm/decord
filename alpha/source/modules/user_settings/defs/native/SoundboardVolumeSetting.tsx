// Module ID: 17525
// Function ID: 17526
// Name: SoundboardVolumeSetting
// Dependencies: [8561, 11960, 1114, 14567, 11939, 7764, 2]

// Module 17525 (SoundboardVolumeSetting)
import intl2 from "intl" /* 1114 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7764 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 11939 */;
import SoundboardUtils from "SoundboardUtils" /* 14567 */;
import SettingBuilders from "SettingBuilders" /* 11960 */;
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
