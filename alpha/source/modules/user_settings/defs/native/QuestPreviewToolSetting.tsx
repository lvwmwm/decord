// Module ID: 17767
// Function ID: 17768
// Name: QuestPreviewToolSetting
// Dependencies: [1071, 12313, 1114, 9931, 15057, 17768, 2]

// Module 17767 (QuestPreviewToolSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import hooks_QuestHooks from "hooks/QuestHooks" /* 9931 */;
import QuestsIcon from "QuestsIcon" /* 15057 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.BDUDau);
  },
  usePredicate() {
    const obj = hooks_QuestHooks;
    return obj.useIsPreviewerOnAnyQuest();
  },
  parent: null,
  IconComponent: QuestsIcon.QuestsIcon,
  screen: {
    route: UserSettingsSections.QUEST_PREVIEW_TOOL_2,
    getComponent() {
      return require("SettingsQuestPreviewScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/QuestPreviewToolSetting.tsx");

export default route;
