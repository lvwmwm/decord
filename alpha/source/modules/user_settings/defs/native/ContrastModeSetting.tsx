// Module ID: 17733
// Function ID: 17734
// Name: ContrastModeSetting
// Dependencies: [19, 5316, 8571, 21, 16508, 17629, 12082, 11972, 1114, 1189, 2]

// Module 17733 (ContrastModeSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import CirclePlusIcon from "CirclePlusIcon" /* 12082 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16508 */;
import CircleMinusIcon from "CircleMinusIcon" /* 17629 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5316 */;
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
