// Module ID: 19657
// Function ID: 19658
// Name: ConjureMidTurnCaption
// Dependencies: [1114, 4462, 2]
// Exports: midTurnCaption

// Module 19657 (ConjureMidTurnCaption)
import intl5 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureMidTurnCaption.tsx");

export function midTurnCaption(acknowledges) {
  if ("steered" === acknowledges) {
    const intl4 = intl5.intl;
    return intl4.string(_modDef4462.Mv5OmK);
  } else if ("queued" === acknowledges) {
    const intl3 = intl5.intl;
    return intl3.string(_modDef4462["Po/2mi"]);
  } else if ("restarting" === acknowledges) {
    const intl2 = intl5.intl;
    return intl2.string(_modDef4462.Vj0woh);
  } else {
    const intl = intl5.intl;
    return intl.string(_modDef4462.gY3L8p);
  }
}
