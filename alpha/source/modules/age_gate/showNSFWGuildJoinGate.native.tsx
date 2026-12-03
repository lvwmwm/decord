// Module ID: 7629
// Function ID: 7630
// Name: showNSFWGuildJoinGate
// Dependencies: [5719, 7630, 2123, 2]
// Exports: showNSFWGuildJoinGate

// Module 7629 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7630, dependencyMap.paths), obj2);
}
