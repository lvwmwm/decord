// Module ID: 20690
// Function ID: 20691
// Name: DefaultMemberPermissionsSheet
// Dependencies: [19, 5113, 21, 504, 7708, 7651, 1113, 20691, 8309, 2]
// Exports: default

// Module 20690 (DefaultMemberPermissionsSheet)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5113 */;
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
    const ActionSheet = tmp(7708).ActionSheet;
    ({ title: intl.string(guildId(1113).t["4gMlpQ"]) });
    const BottomSheetTitleHeader = tmp(7651).BottomSheetTitleHeader;
    intl = tmp(1113).intl;
    ({ guild: stateFromStores, permissions: tmpResult.getRequiredPermissions(defaultMemberPermissions), granted: true });
    const PermissionItems = tmp(20691).PermissionItems;
    tmp4 = <ActionSheet header={null}>{null}</ActionSheet>;
    tmpResult = guildId(8309);
  }
  return tmp4;
};
