// Module ID: 7722
// Function ID: 7723
// Name: showNSFWGuildJoinGate
// Dependencies: [5806, 7723, 2125, 2]
// Exports: showNSFWGuildJoinGate

// Module 7722 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7723, dependencyMap.paths), obj2);
}
