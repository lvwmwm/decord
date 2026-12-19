// Module ID: 21016
// Function ID: 21017
// Name: LinkedGameOrganizationManagement
// Dependencies: [19, 17, 1071, 21, 5299, 575, 1508, 21017, 5826, 21010, 21019, 21011, 1114, 2708, 21012, 10876, 21013, 2]
// Exports: default

// Module 21016 (LinkedGameOrganizationManagement)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import RolePillDefault from "RolePill" /* 10876 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
const GuildSettingsSections = Constants.GuildSettingsSections;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { divider: obj2 };
obj2 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkedGameOrganizationManagement.tsx");

export default function LinkedGameOrganizationManagement(arg0) {
  let application;
  let canManageLinkedChannels;
  let canManageRoles;
  let canUnlink;
  let channelLinks;
  let closure_0;
  let fn;
  let fn2;
  let game;
  let gameOrganization;
  let guild;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let obj6;
  let obj9;
  let roles;
  let tmp4Result3;
  let tmp9Result;
  ({ guild, gameOrganization } = arg0);
  _require = undefined;
  const tmp = closure_7();
  let obj = require("useNavigation");
  _require = obj.useNavigation();
  const id = guild.id;
  const tmp5 = id(21017)(guild, gameOrganization);
  ({ roles, channelLinks } = tmp5);
  let tmp9Result6 = channelLinks.length > 0;
  let tmp9Result5 = roles.length > 0;
  ({ application, game, canUnlink, canManageRoles, canManageLinkedChannels } = tmp5);
  const obj2 = { spacing: id(575).space.PX_24, children: items };
  const Stack = require("Stack/Stack").Stack;
  const obj3 = { gameOrganization, application, game, trailing: tmp9Result };
  tmp9Result = null;
  const tmp10 = id(21010);
  const tmp8 = closure_6;
  if (canUnlink) {
    const obj4 = { guildId: id, gameOrganization };
    tmp9Result = tmp9(tmp4(21019), obj4);
  }
  items = [closure_5(tmp10, obj3), , , ];
  let tmp9Result4 = tmp9Result5;
  if (tmp9Result4) {
    const obj5 = { title: intl.string(id(2708).WAlYvN), description: intl2.string(id(2708).YS7wFr), onPress: fn, children: closure_5(tmp4Result3, obj6) };
    const tmp4Result = id(21011);
    intl = tmp2(1114).intl;
    intl2 = tmp2(1114).intl;
    fn = null;
    if (canManageRoles) {
      fn = () => closure_0.push(GuildSettingsSections.ROLES);
    }
    obj6 = {
      children: roles.map((role) => {
          const obj = { role, guildId: id };
          return hasOwnProperty(RolePillDefault, obj, role.id);
        })
    };
    tmp4Result3 = id(21012);
    tmp9Result4 = tmp9(tmp4Result, obj5);
  }
  items[1] = tmp9Result4;
  if (tmp9Result5) {
    tmp9Result5 = tmp9Result6;
  }
  if (tmp9Result5) {
    const obj7 = { style: tmp.divider };
    tmp9Result5 = tmp9(View, obj7);
  }
  items[2] = tmp9Result5;
  if (tmp9Result6) {
    const obj8 = { title: intl3.string(id(2708)["/HzaEf"]), description: intl4.string(id(2708)["6w1vpt"]), onPress: fn2, children: closure_5(id(21013), obj9) };
    const tmp4Result4 = id(21011);
    intl3 = tmp2(1114).intl;
    intl4 = tmp2(1114).intl;
    fn2 = null;
    if (canManageLinkedChannels) {
      fn2 = () => closure_0.push(GuildSettingsSections.LOBBIES_LINKED);
    }
    obj9 = { links: channelLinks };
    tmp9Result6 = tmp9(tmp4Result4, obj8);
  }
  items[3] = tmp9Result6;
  return tmp8(Stack, obj2);
};
