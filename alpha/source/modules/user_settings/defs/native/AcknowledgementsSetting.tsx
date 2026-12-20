// Module ID: 18048
// Function ID: 18049
// Name: AcknowledgementsSetting
// Dependencies: [1071, 6015, 12148, 1114, 6040, 2]

// Module 18048 (AcknowledgementsSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import LinkingDefault from "Linking" /* 6015 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6040 */;
import SettingBuilders from "SettingBuilders" /* 12148 */;
import size from "module_2" /* 2 */;

const MarketingURLs = Constants.MarketingURLs;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["0nUKy3"]);
  },
  parent: null,
  IconComponent: CircleInformationIcon.CircleInformationIcon,
  onPress: function handleAcknowledgementsSettingPress() {
    const obj = LinkingDefault;
    obj.openURL(MarketingURLs.ACKNOWLEDGEMENTS);
  },
  withArrow: true
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AcknowledgementsSetting.tsx");

export default pressable;
