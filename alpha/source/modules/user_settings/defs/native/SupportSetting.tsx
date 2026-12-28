// Module ID: 18187
// Function ID: 18188
// Name: SupportSetting
// Dependencies: [12315, 1114, 10664, 18188, 2]

// Module 18187 (SupportSetting)
import intl2 from "intl" /* 1114 */;
import CircleQuestionIcon from "CircleQuestionIcon" /* 10664 */;
import SupportUtils from "SupportUtils" /* 18188 */;
import SettingBuilders from "SettingBuilders" /* 12315 */;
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
