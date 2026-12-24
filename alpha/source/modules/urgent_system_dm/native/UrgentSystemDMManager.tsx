// Module ID: 20872
// Function ID: 20873
// Name: UrgentSystemDMManager
// Dependencies: [20873, 5833, 1114, 20875, 2]

// Module 20872 (UrgentSystemDMManager)
import intl3 from "intl" /* 1114 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5833 */;
import UrgentSystemDMManagerBaseDefault from "UrgentSystemDMManagerBase" /* 20873 */;
import navigateToSystemDMDefault from "navigateToSystemDM" /* 20875 */;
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
