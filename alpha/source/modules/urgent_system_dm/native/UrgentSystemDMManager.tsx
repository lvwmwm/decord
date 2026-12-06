// Module ID: 20297
// Function ID: 20298
// Name: UrgentSystemDMManager
// Dependencies: [20298, 5615, 1113, 20300, 2]

// Module 20297 (UrgentSystemDMManager)
import intl3 from "intl" /* 1113 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5615 */;
import UrgentSystemDMManagerBaseDefault from "UrgentSystemDMManagerBase" /* 20298 */;
import navigateToSystemDMDefault from "navigateToSystemDM" /* 20300 */;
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
