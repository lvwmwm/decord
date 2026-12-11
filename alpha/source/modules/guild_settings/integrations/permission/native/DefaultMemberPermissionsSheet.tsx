// Module ID: 20659
// Function ID: 20660
// Name: DefaultMemberPermissionsSheet
// Dependencies: [19, 5109, 21, 504, 7703, 7646, 1113, 20660, 8304, 2]
// Exports: default

// Module 20659 (DefaultMemberPermissionsSheet)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5109 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/guild_settings/integrations/permission/native/DefaultMemberPermissionsSheet.tsx");

export default function DefaultMemberPermissionsSheet(guildId) {
  let intl;
  let tmpResult;
  guildId = guildId.guildId;
  const defaultMemberPermissions = guildId.defaultMemberPermissions;
  const items = [GuildStore];
  const items1 = [guildId];
  const obj = guildId(504);
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId), items1);
  let tmp4 = null;
  if (null != stateFromStores) {
    const ActionSheet = tmp(7703).ActionSheet;
    ({ title: intl.string(guildId(1113).t["4gMlpQ"]) });
    const BottomSheetTitleHeader = tmp(7646).BottomSheetTitleHeader;
    intl = tmp(1113).intl;
    ({ guild: stateFromStores, permissions: tmpResult.getRequiredPermissions(defaultMemberPermissions), granted: true });
    const PermissionItems = tmp(20660).PermissionItems;
    tmp4 = <ActionSheet header={null}>{null}</ActionSheet>;
    tmpResult = guildId(8304);
  }
  return tmp4;
};
