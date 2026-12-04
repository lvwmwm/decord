// Module ID: 17100
// Function ID: 17101
// Name: ReduceSaturationSetting
// Dependencies: [19, 5102, 9614, 21, 15906, 16997, 13163, 12030, 1112, 1187, 2]

// Module 17100 (ReduceSaturationSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import native from "native" /* 1187 */;
import SettingsConstants from "SettingsConstants" /* 9614 */;
import CirclePlusIcon from "CirclePlusIcon" /* 13163 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 15906 */;
import CircleMinusIcon from "CircleMinusIcon" /* 16997 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5102 */;
import SettingBuilders from "SettingBuilders" /* 12030 */;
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
