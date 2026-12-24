// Module ID: 20855
// Function ID: 20856
// Name: UrgentSystemDMManager
// Dependencies: [20856, 5831, 1114, 20858, 2]

// Module 20855 (UrgentSystemDMManager)
import intl3 from "intl" /* 1114 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5831 */;
import UrgentSystemDMManagerBaseDefault from "UrgentSystemDMManagerBase" /* 20856 */;
import navigateToSystemDMDefault from "navigateToSystemDM" /* 20858 */;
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
