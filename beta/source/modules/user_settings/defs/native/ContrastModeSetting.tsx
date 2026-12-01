// Module ID: 17041
// Function ID: 17042
// Name: ContrastModeSetting
// Dependencies: [19, 5045, 9556, 21, 15848, 16939, 13104, 11972, 1112, 1187, 2]

// Module 17041 (ContrastModeSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import native from "native" /* 1187 */;
import SettingsConstants from "SettingsConstants" /* 9556 */;
import CirclePlusIcon from "CirclePlusIcon" /* 13104 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 15848 */;
import CircleMinusIcon from "CircleMinusIcon" /* 16939 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5045 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["TYyfO/"]);
  },
  parent: MobileUserSettings.ACCESSIBILITY,
  useTrailing() {
    const BetaTag = native.BetaTag;
    return <BetaTag size={native.BetaSizes.SMALL} />;
  },
  useProps: function useContrastSettingProps() {
    let contrast;
    return react.useMemo(() => {
      const obj = { value: contrast.contrast, onChangeEnd: AccessibilityActionCreators.setContrast, minValue: 0, maxValue: 2, step: 0.1, startIcon: jsx(CircleMinusIcon.CircleMinusIcon, {}), endIcon: jsx(CirclePlusIcon.CirclePlusIcon, {}) };
      return obj;
    }, []);
  }
};
const slider = SettingBuilders.createSlider(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ContrastModeSetting.tsx");

export default slider;
