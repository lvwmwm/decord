// Module ID: 7568
// Function ID: 7569
// Name: showNSFWGuildJoinGate
// Dependencies: [6131, 7569, 2121, 2]
// Exports: showNSFWGuildJoinGate

// Module 7568 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7569, dependencyMap.paths), obj2);
}
