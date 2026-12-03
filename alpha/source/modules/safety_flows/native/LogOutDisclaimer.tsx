// Module ID: 20974
// Function ID: 20975
// Name: LogOutDisclaimer
// Dependencies: [21, 15246, 5672, 1112, 3256, 5820, 2]
// Exports: default

// Module 20974 (LogOutDisclaimer)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3256 from "module_3256" /* 3256 */;
import Text_Text from "Text/Text" /* 5672 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5820 */;
import ModalDisclaimer2 from "ModalDisclaimer" /* 15246 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/safety_flows/native/LogOutDisclaimer.tsx");

export default function LogOutDisclaimer() {
  let intl;
  const ModalDisclaimer = ModalDisclaimer2.ModalDisclaimer;
  ({ variant: "body-xs/medium", children: intl.format(_modDef3256["0DHxym"], obj3) });
  const Text = Text_Text.Text;
  intl = intl2.intl;
  return <ModalDisclaimer>{null}</ModalDisclaimer>;
};
