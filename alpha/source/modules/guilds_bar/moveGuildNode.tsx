// Module ID: 18604
// Function ID: 18605
// Name: moveGuildNode
// Dependencies: [6060, 5593, 6597, 2]
// Exports: default, persistGuildsBarOrder

// Module 18604 (moveGuildNode)
import UserSettingsActionCreators from "UserSettingsActionCreators" /* 5593 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6597 */;
import SortedGuildStore from "SortedGuildStore" /* 6060 */;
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
