// Module ID: 19553
// Function ID: 19554
// Name: useConjureProjectEventLine
// Dependencies: [19, 5163, 1391, 1114, 4434, 12201, 504, 5499, 19554, 2]
// Exports: default, getRemixedEventBullets

// Module 19553 (useConjureProjectEventLine)
import intl15 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import conjureMessageAuthors from "conjureMessageAuthors" /* 12201 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5163 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

const result = size.fileFinishedImporting("modules/conjure/chat/useConjureProjectEventLine.tsx");

export default function useConjureProjectEventLine(arg0, actor_user_id, arg2) {
  let closure_1;
  let moved_to_guild_id;
  let stateFromStores;
  function userHook(arg0, arg1) {
    return closure_1(stateFromStores.id, name, arg1);
  }
  _require = actor_user_id;
  importDefault = arg2;
  actor_user_id = actor_user_id.actor_user_id;
  const items = [actor_user_id];
  const effect = stateFromStores.useEffect(() => {
    const obj = conjureMessageAuthors;
    const messageAuthor = obj.requestMessageAuthor(actor_user_id);
  }, items);
  let tmp2 = _require;
  let obj = require("get initialized");
  const items1 = [moved_to_guild_id];
  const items2 = [actor_user_id];
  stateFromStores = obj.useStateFromStores(items1, () => {
    let user = null;
    if (null != actor_user_id) {
      user = UserStore.getUser(tmp);
    }
    return user;
  }, items2);
  const obj2 = require("UserUtils");
  let name = obj2.useName(stateFromStores);
  const tmp7 = require("useConjurePublishedAppName")(arg0);
  const items3 = [name];
  const items4 = [actor_user_id.guild_id];
  const obj3 = require("get initialized");
  let stateFromStores1 = obj3.useStateFromStores(items3, () => {
    let tmp2 = null;
    if (null != actor_user_id.guild_id) {
      const guild = GuildStore.getGuild(tmp.guild_id);
      name = undefined;
      if (guild != null) {
        name = guild.name;
      }
      tmp2 = name;
    }
    return tmp2;
  }, items4);
  const tmp8 = name;
  if (stateFromStores1 == null) {
    let guild_name = null;
    if ("app_removed" === actor_user_id.type) {
      guild_name = actor_user_id.guild_name;
    }
    stateFromStores1 = guild_name;
  }
  if (stateFromStores1 == null) {
    const intl = tmp2(tmp3[3]).intl;
    stateFromStores1 = intl.string(tmp6(tmp3[4]).R1tPlP);
  }
  moved_to_guild_id = undefined;
  if ("app_removed" === actor_user_id.type) {
    moved_to_guild_id = actor_user_id.moved_to_guild_id;
  }
  const items5 = [tmp8];
  const items6 = [moved_to_guild_id];
  const tmp2Result = tmp2(actor_user_id[6]);
  const stateFromStores2 = tmp2Result.useStateFromStores(items5, () => {
    let tmp2 = null;
    if (null != moved_to_guild_id) {
      const guild = GuildStore.getGuild(tmp);
      name = undefined;
      if (guild != null) {
        name = guild.name;
      }
      tmp2 = name;
    }
    return tmp2;
  }, items6);
  let tmp13 = null;
  if (null != stateFromStores) {
    tmp13 = null;
    if (null != name) {
      tmp13 = { user: name, userHook };
      const obj4 = { user: name, userHook };
    }
  }
  const type = actor_user_id.type;
  if ("app_removed" === type) {
    if (null != moved_to_guild_id) {
      let formatResult;
      let moved_to_guild_name = stateFromStores2;
      if (stateFromStores2 == null) {
        moved_to_guild_name = actor_user_id.moved_to_guild_name;
      }
      if (moved_to_guild_name == null) {
        const intl12 = tmp2(tmp3[3]).intl;
        moved_to_guild_name = intl12.string(tmp6(tmp3[4]).R1tPlP);
      }
      if (null == tmp13) {
        const intl14 = tmp2(tmp3[3]).intl;
        const obj5 = { app: tmp7, server: stateFromStores1, newServer: moved_to_guild_name };
        formatResult = intl14.format(tmp6(tmp3[4]).NVM0sD, obj5);
      } else {
        const intl13 = tmp2(tmp3[3]).intl;
        const format5 = intl13.format;
        const obj6 = { app: tmp7, server: stateFromStores1, newServer: moved_to_guild_name };
        const prop = tmp6(tmp3[4])["/hlliy"];
        const merged = Object.assign(tmp13);
        formatResult = format5(prop, obj6);
      }
      return formatResult;
    } else {
      let formatResult1;
      if (null == tmp13) {
        const intl11 = tmp2(tmp3[3]).intl;
        const obj7 = { app: tmp7, server: stateFromStores1 };
        formatResult1 = intl11.format(tmp6(tmp3[4]).Lwsrhg, obj7);
      } else {
        const intl10 = tmp2(tmp3[3]).intl;
        const format4 = intl10.format;
        const obj8 = { app: tmp7, server: stateFromStores1 };
        const qqePfT = tmp6(tmp3[4]).qqePfT;
        const merged1 = Object.assign(tmp13);
        formatResult1 = format4(qqePfT, obj8);
      }
      return formatResult1;
    }
  } else if ("bot_removed" === type) {
    let formatResult2;
    if (null == tmp13) {
      const intl9 = tmp2(tmp3[3]).intl;
      const obj9 = { app: tmp7, server: stateFromStores1 };
      formatResult2 = intl9.format(tmp6(tmp3[4]).mT7EQG, obj9);
    } else {
      const intl8 = tmp2(tmp3[3]).intl;
      const format3 = intl8.format;
      const obj10 = { app: tmp7, server: stateFromStores1 };
      const prop1 = tmp6(tmp3[4])["lA/crI"];
      const merged2 = Object.assign(tmp13);
      formatResult2 = format3(prop1, obj10);
    }
    return formatResult2;
  } else if ("preview_bot_removed" === type) {
    let formatResult3;
    if (null == tmp13) {
      const intl7 = tmp2(tmp3[3]).intl;
      const obj11 = { app: tmp7, server: stateFromStores1 };
      formatResult3 = intl7.format(tmp6(tmp3[4])["4LVIeo"], obj11);
    } else {
      const intl6 = tmp2(tmp3[3]).intl;
      const format2 = intl6.format;
      const obj12 = { app: tmp7, server: stateFromStores1 };
      const YJOV6D = tmp6(tmp3[4]).YJOV6D;
      const merged3 = Object.assign(tmp13);
      formatResult3 = format2(YJOV6D, obj12);
    }
    return formatResult3;
  } else if ("app_channel_deleted" === type) {
    let formatResult4;
    let str4 = actor_user_id.channel_name;
    if (str4 == null) {
      str4 = "";
    }
    if (null == tmp13) {
      const intl5 = tmp2(tmp3[3]).intl;
      const obj13 = { channel: str4, server: stateFromStores1 };
      formatResult4 = intl5.format(tmp6(tmp3[4])["4VQfid"], obj13);
    } else {
      const intl4 = tmp2(tmp3[3]).intl;
      const format = intl4.format;
      const obj14 = { channel: str4, server: stateFromStores1 };
      const RlMIJN = tmp6(tmp3[4]).RlMIJN;
      const merged4 = Object.assign(tmp13);
      formatResult4 = format(RlMIJN, obj14);
    }
    return formatResult4;
  } else if ("remixed" === type) {
    const intl3 = tmp2(tmp3[3]).intl;
    const obj15 = { source: actor_user_id.source_name };
    return intl3.format(require("module_4434").mHCXtm, obj15);
  } else if ("voice_channel_pin" === type) {
    const intl2 = tmp2(tmp3[3]).intl;
    return intl2.string(require("module_4434").UGAfl9);
  } else {
    return "staff_notice" === type ? actor_user_id.message : undefined;
  }
};
export function getRemixedEventBullets(arg0) {
  let items1;
  const intl = intl15.intl;
  const format = intl.format;
  const tmp4 = _modDef4434;
  const tmp5 = arg0;
  if (tmp5) {
    const items = [format(tmp4.YNr0YO, {}), , ];
    const intl3 = tmp(1114).intl;
    items[1] = intl3.format(_modDef4434["9BOi1s"], {});
    const intl4 = tmp(1114).intl;
    items[2] = intl4.format(_modDef4434.BjYCsY, {});
    items1 = items;
  } else {
    items1 = [format(tmp4.s8PIYh, {}), ];
    const intl2 = tmp(1114).intl;
    items1[1] = intl2.format(_modDef4434.TQN0MY, {});
  }
  return items1;
}
