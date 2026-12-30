// Module ID: 17633
// Function ID: 17634
// Name: QuestHomeSetting
// Dependencies: [1071, 12411, 1114, 9922, 15191, 17634, 9942, 6277, 2]

// Module 17633 (QuestHomeSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import QuestContent from "QuestContent" /* 6277 */;
import QuestsEligibility from "QuestsEligibility" /* 9922 */;
import utils_QuestUtils from "utils/QuestUtils" /* 9942 */;
import QuestsIcon from "QuestsIcon" /* 15191 */;
import SettingBuilders from "SettingBuilders" /* 12411 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.JALI2K);
  },
  usePredicate() {
    const obj = QuestsEligibility;
    return obj.getIsEligibleForQuests();
  },
  parent: null,
  IconComponent: QuestsIcon.QuestsIcon,
  screen: {
    route: UserSettingsSections.QUESTS,
    getComponent() {
      return require("QuestHomeSetting").default;
    }
  },
  usePreNavigationAction() {
    return () => {
      const obj = utils_QuestUtils;
      const obj2 = { fromContent: QuestContent.QuestContent.USER_SETTINGS };
      const result = obj.setQuestHomeUtmContext(obj2);
      return true;
    };
  }
};
const route = SettingBuilders.createRoute(obj);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/QuestHomeSetting.tsx");

export default route;
