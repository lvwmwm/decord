// Module ID: 18178
// Function ID: 18179
// Name: SupportSetting
// Dependencies: [12313, 1114, 10663, 18179, 2]

// Module 18178 (SupportSetting)
import intl2 from "intl" /* 1114 */;
import CircleQuestionIcon from "CircleQuestionIcon" /* 10663 */;
import SupportUtils from "SupportUtils" /* 18179 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
import size from "module_2" /* 2 */;

const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["Yl/Riu"]);
  },
  parent: null,
  IconComponent: CircleQuestionIcon.CircleQuestionIcon,
  onPress: SupportUtils.emailSupport,
  withArrow: true
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/SupportSetting.tsx");

export default pressable;
