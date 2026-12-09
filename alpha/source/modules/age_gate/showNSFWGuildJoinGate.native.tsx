// Module ID: 7688
// Function ID: 7689
// Name: showNSFWGuildJoinGate
// Dependencies: [5772, 7689, 2125, 2]
// Exports: showNSFWGuildJoinGate

// Module 7688 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7689, dependencyMap.paths), obj2);
}
