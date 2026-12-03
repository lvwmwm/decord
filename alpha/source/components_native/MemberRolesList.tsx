// Module ID: 12268
// Function ID: 12269
// Name: MemberRolesList
// Dependencies: [19, 17, 5060, 21, 5154, 504, 10566, 2]
// Exports: default

// Module 12268 (MemberRolesList)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import RolePillDefault from "RolePill" /* 10566 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5060 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles({ wrapper: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" } });
const result = size.fileFinishedImporting("components_native/MemberRolesList.tsx");

export default function MemberRolesList(userRoles) {
  let items1;
  userRoles = userRoles.userRoles;
  const guild = userRoles.guild;
  const style = userRoles.style;
  const tmp = closure_6();
  const items = [GuildRoleStore];
  const obj = userRoles(504);
  const stateFromStores = obj.useStateFromStores(items, () => GuildRoleStore.getSortedRoles(guild.id));
  const tmp4 = <View />;
  let tmp2Result = tmp4;
  const tmp2 = jsx;
  const tmp3 = View;
  if (null != userRoles) {
    tmp2Result = tmp4;
    if (userRoles.length > 0) {
      const found = stateFromStores.filter((id) => userRoles.includes(id.id));
      const obj2 = { style: items1, children: found.map((role) => jsx(RolePillDefault, { role, guildId: guild.id }, role.id)) };
      items1 = [tmp.wrapper, style];
      tmp2Result = tmp2(tmp3, obj2);
    }
  }
  return tmp2Result;
};
