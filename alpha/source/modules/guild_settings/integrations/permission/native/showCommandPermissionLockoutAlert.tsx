// Module ID: 20959
// Function ID: 20960
// Name: showCommandPermissionLockoutAlert
// Dependencies: [1071, 5763, 1114, 20958, 6043, 2197, 2]
// Exports: default

// Module 20959 (showCommandPermissionLockoutAlert)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2197 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5763 */;
import LinkingDefault from "Linking" /* 6043 */;
import CommandPermissionLockout from "CommandPermissionLockout" /* 20958 */;
import size from "module_2" /* 2 */;

const HelpdeskArticles = Constants.HelpdeskArticles;
const result = size.fileFinishedImporting("modules/guild_settings/integrations/permission/native/showCommandPermissionLockoutAlert.tsx");

export default function showCommandPermissionLockoutAlert(arg0, name) {
  let constants;
  let intl;
  let intl2;
  let obj2;
  const tmp = actions_AlertActionCreatorsDefault;
  let obj = {
    title: intl.string(intl3.t.vElC9b),
    body: obj2.getCommandPermissionLockoutMessage(arg0, name),
    cancelText: intl2.string(intl3.t.psXQHP),
    onCancel() {
      const openURL = LinkingDefault.openURL;
      LinkingDefault;
      const obj = HelpdeskUtilsDefault;
      openURL(obj.getArticleURL(constants.APPLICATION_COMMAND_PERMISSIONS_LOCKOUT));
    }
  };
  const show = tmp.show;
  intl = intl3.intl;
  obj2 = CommandPermissionLockout;
  intl2 = intl3.intl;
  show(obj);
};
