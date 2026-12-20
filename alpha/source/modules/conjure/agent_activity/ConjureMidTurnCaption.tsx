// Module ID: 19616
// Function ID: 19617
// Name: ConjureMidTurnCaption
// Dependencies: [1114, 4434, 2]
// Exports: midTurnCaption

// Module 19616 (ConjureMidTurnCaption)
import intl5 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureMidTurnCaption.tsx");

export function midTurnCaption(acknowledges) {
  if ("steered" === acknowledges) {
    const intl4 = intl5.intl;
    return intl4.string(_modDef4434.Mv5OmK);
  } else if ("queued" === acknowledges) {
    const intl3 = intl5.intl;
    return intl3.string(_modDef4434["Po/2mi"]);
  } else if ("restarting" === acknowledges) {
    const intl2 = intl5.intl;
    return intl2.string(_modDef4434.Vj0woh);
  } else {
    const intl = intl5.intl;
    return intl.string(_modDef4434.gY3L8p);
  }
}
