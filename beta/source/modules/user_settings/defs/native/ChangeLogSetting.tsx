// Module ID: 18169
// Function ID: 18170
// Name: ChangeLogSetting
// Dependencies: [1071, 12305, 1114, 6136, 18170, 2]

// Module 18169 (ChangeLogSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6136 */;
import ChangeLogModal from "ChangeLogModal" /* 18170 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.LRmNAl);
  },
  parent: null,
  IconComponent: CircleInformationIcon.CircleInformationIcon,
  screen: {
    route: UserSettingsSections.CHANGE_LOG,
    getComponent() {
      return ChangeLogModal.ChangeLogScreen;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ChangeLogSetting.tsx");

export default route;
