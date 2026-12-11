// Module ID: 17560
// Function ID: 17561
// Name: ContrastModeSetting
// Dependencies: [19, 5243, 8480, 21, 16346, 17456, 13114, 11869, 1113, 1188, 2]

// Module 17560 (ContrastModeSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import CirclePlusIcon from "CirclePlusIcon" /* 13114 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16346 */;
import CircleMinusIcon from "CircleMinusIcon" /* 17456 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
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
