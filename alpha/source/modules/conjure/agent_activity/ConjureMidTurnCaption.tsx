// Module ID: 19541
// Function ID: 19542
// Name: ConjureMidTurnCaption
// Dependencies: [1114, 4451, 2]
// Exports: midTurnCaption

// Module 19541 (ConjureMidTurnCaption)
import intl5 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureMidTurnCaption.tsx");

export function midTurnCaption(acknowledges) {
  if ("steered" === acknowledges) {
    const intl4 = intl5.intl;
    return intl4.string(_modDef4451.Mv5OmK);
  } else if ("queued" === acknowledges) {
    const intl3 = intl5.intl;
    return intl3.string(_modDef4451["Po/2mi"]);
  } else if ("restarting" === acknowledges) {
    const intl2 = intl5.intl;
    return intl2.string(_modDef4451.Vj0woh);
  } else {
    const intl = intl5.intl;
    return intl.string(_modDef4451.gY3L8p);
  }
}
