// Module ID: 20531
// Function ID: 20532
// Name: showCommandPermissionLockoutAlert
// Dependencies: [1071, 5618, 1113, 20530, 5898, 2194, 2]
// Exports: default

// Module 20531 (showCommandPermissionLockoutAlert)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2194 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5618 */;
import LinkingDefault from "Linking" /* 5898 */;
import CommandPermissionLockout from "CommandPermissionLockout" /* 20530 */;
import size from "module_2" /* 2 */;

const HelpdeskArticles = Constants.HelpdeskArticles;
const result = size.fileFinishedImporting("modules/guild_settings/integrations/permission/native/showCommandPermissionLockoutAlert.tsx");

export default function showCommandPermissionLockoutAlert(arg0, name) {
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
