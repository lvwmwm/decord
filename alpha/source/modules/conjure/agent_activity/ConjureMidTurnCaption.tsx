// Module ID: 19326
// Function ID: 19327
// Name: ConjureMidTurnCaption
// Dependencies: [1113, 4379, 2]
// Exports: midTurnCaption

// Module 19326 (ConjureMidTurnCaption)
import intl5 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureMidTurnCaption.tsx");

export function midTurnCaption(acknowledges) {
  if ("steered" === acknowledges) {
    const intl4 = intl5.intl;
    return intl4.string(_modDef4379.Mv5OmK);
  } else if ("queued" === acknowledges) {
    const intl3 = intl5.intl;
    return intl3.string(_modDef4379["Po/2mi"]);
  } else if ("restarting" === acknowledges) {
    const intl2 = intl5.intl;
    return intl2.string(_modDef4379.Vj0woh);
  } else {
    const intl = intl5.intl;
    return intl.string(_modDef4379.gY3L8p);
  }
}
