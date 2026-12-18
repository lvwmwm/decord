// Module ID: 17984
// Function ID: 17985
// Name: SupportSetting
// Dependencies: [11993, 1114, 10572, 17985, 2]

// Module 17984 (SupportSetting)
import intl2 from "intl" /* 1114 */;
import CircleQuestionIcon from "CircleQuestionIcon" /* 10572 */;
import SupportUtils from "SupportUtils" /* 17985 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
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
