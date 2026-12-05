// Module ID: 18523
// Function ID: 18524
// Name: moveGuildNode
// Dependencies: [6042, 5576, 6579, 2]
// Exports: default, persistGuildsBarOrder

// Module 18523 (moveGuildNode)
import UserSettingsActionCreators from "UserSettingsActionCreators" /* 5576 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6579 */;
import SortedGuildStore from "SortedGuildStore" /* 6042 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guilds_bar/moveGuildNode.tsx");

export default function moveGuildNode(id, id1, c4, flag2) {
  let flag = c4;
  if (c4 === undefined) {
    flag = false;
  }
  if (flag2 === undefined) {
    flag2 = false;
  }
  const obj = GuildActionCreatorsDefault;
  obj.moveById(id, id1, flag, flag2);
  const obj2 = UserSettingsActionCreators;
  obj2.saveGuildFolders(SortedGuildStore.getCompatibleGuildFolders());
};
export function persistGuildsBarOrder() {
  const obj = UserSettingsActionCreators;
  obj.saveGuildFolders(SortedGuildStore.getCompatibleGuildFolders());
}
