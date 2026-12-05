// Module ID: 18757
// Function ID: 18758
// Name: moveGuildNode
// Dependencies: [6069, 5605, 6606, 2]
// Exports: default, persistGuildsBarOrder

// Module 18757 (moveGuildNode)
import UserSettingsActionCreators from "UserSettingsActionCreators" /* 5605 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6606 */;
import SortedGuildStore from "SortedGuildStore" /* 6069 */;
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
