// Module ID: 17267
// Function ID: 17268
// Name: ReduceSaturationSetting
// Dependencies: [19, 5155, 8379, 21, 16050, 17164, 12849, 11619, 1112, 1187, 2]

// Module 17267 (ReduceSaturationSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import native from "native" /* 1187 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import CirclePlusIcon from "CirclePlusIcon" /* 12849 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16050 */;
import CircleMinusIcon from "CircleMinusIcon" /* 17164 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["5PWWCY"]);
  },
  parent: MobileUserSettings.ACCESSIBILITY,
  useTrailing() {
    const BetaTag = native.BetaTag;
    return <BetaTag size={native.BetaSizes.SMALL} />;
  },
  useProps: function useSaturationSettingProps() {
    let saturation;
    return react.useMemo(() => {
      const obj = { value: saturation.saturation, onChangeEnd: AccessibilityActionCreators.setSaturation, minValue: 0, maxValue: 1, step: 0.05, startIcon: jsx(CircleMinusIcon.CircleMinusIcon, {}), endIcon: jsx(CirclePlusIcon.CirclePlusIcon, {}) };
      return obj;
    }, []);
  }
};
const slider = SettingBuilders.createSlider(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ReduceSaturationSetting.tsx");

export default slider;
