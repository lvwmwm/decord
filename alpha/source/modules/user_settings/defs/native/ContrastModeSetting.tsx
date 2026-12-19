// Module ID: 17908
// Function ID: 17909
// Name: ContrastModeSetting
// Dependencies: [19, 5300, 8558, 21, 16688, 17804, 12265, 12146, 1114, 1189, 2]

// Module 17908 (ContrastModeSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import CirclePlusIcon from "CirclePlusIcon" /* 12265 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16688 */;
import CircleMinusIcon from "CircleMinusIcon" /* 17804 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import SettingBuilders from "SettingBuilders" /* 12146 */;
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
