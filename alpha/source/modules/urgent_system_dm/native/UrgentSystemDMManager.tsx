// Module ID: 20928
// Function ID: 20929
// Name: UrgentSystemDMManager
// Dependencies: [20929, 5834, 1114, 20931, 2]

// Module 20928 (UrgentSystemDMManager)
import intl3 from "intl" /* 1114 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5834 */;
import UrgentSystemDMManagerBaseDefault from "UrgentSystemDMManagerBase" /* 20929 */;
import navigateToSystemDMDefault from "navigateToSystemDM" /* 20931 */;
import size from "module_2" /* 2 */;

const tmp2 = new UrgentSystemDMManagerBaseDefault(() => {
  let intl;
  let intl2;
  const obj = { title: intl.string(intl3.t.bAhz9l), body: intl2.string(intl3.t["7KjxW3"]), isDismissable: false, onConfirm: navigateToSystemDMDefault };
  const show = actions_AlertActionCreatorsDefault.show;
  actions_AlertActionCreatorsDefault;
  intl = intl3.intl;
  intl2 = intl3.intl;
  return show(obj);
});
const result = size.fileFinishedImporting("modules/urgent_system_dm/native/UrgentSystemDMManager.tsx");

export default tmp2;
