// Module ID: 7893
// Function ID: 7894
// Name: showNSFWGuildJoinGate
// Dependencies: [5971, 7894, 2128, 2]
// Exports: showNSFWGuildJoinGate

// Module 7893 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7894, dependencyMap.paths), obj2);
}
