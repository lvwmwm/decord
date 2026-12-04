// Module ID: 21046
// Function ID: 21047
// Name: LogOutDisclaimer
// Dependencies: [21, 15316, 5736, 1113, 3270, 5884, 2]
// Exports: default

// Module 21046 (LogOutDisclaimer)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3270 from "module_3270" /* 3270 */;
import Text_Text from "Text/Text" /* 5736 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5884 */;
import ModalDisclaimer2 from "ModalDisclaimer" /* 15316 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/safety_flows/native/LogOutDisclaimer.tsx");

export default function LogOutDisclaimer() {
  let intl;
  const ModalDisclaimer = ModalDisclaimer2.ModalDisclaimer;
  ({ variant: "body-xs/medium", children: intl.format(_modDef3270["0DHxym"], obj3) });
  const Text = Text_Text.Text;
  intl = intl2.intl;
  return <ModalDisclaimer>{null}</ModalDisclaimer>;
};
