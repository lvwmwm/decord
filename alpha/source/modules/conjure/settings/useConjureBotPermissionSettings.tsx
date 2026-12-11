// Module ID: 19121
// Function ID: 19122
// Name: useConjureBotPermissionSettings
// Dependencies: [32, 5, 19, 5109, 5148, 5113, 5174, 5425, 1071, 504, 7846, 7813, 1083, 7815, 2]
// Exports: default

// Module 19121 (useConjureBotPermissionSettings)
import Constants from "Constants" /* 1071 */;
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import GuildRecord from "GuildRecord" /* 5109 */;
import conjureAppInServer from "conjureAppInServer" /* 7846 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5148 */;
import GuildStore from "GuildStore" /* 5113 */;
import PermissionStore from "PermissionStore" /* 5174 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c0, c1, c3, c6, closure_0, closure_4, closure_7, closure_8, permission;

const getGuildEveryoneRoleId = GuildRecord.getGuildEveryoneRoleId;
const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureBotPermissionSettings.tsx");

export default function useConjureBotPermissionSettings(arg0) {
  let canChange;
  let requested;
  let serverName;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureProjectStore];
  const items1 = [arg0];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let prop;
    let prop1;
    const project = ConjureProjectStore.getProject(closure_0);
    const integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
    let install_scope;
    if (project != null) {
      install_scope = project.install_scope;
    }
    let tmp4 = null;
    if ("guild" === install_scope) {
      let guild_id = project.guild_id;
      if (guild_id == null) {
        guild_id = null;
      }
      tmp4 = guild_id;
    }
    const obj = { guildId: tmp4, requested: prop, approved: prop1, unread: null != project && null == integrationStatus };
    prop = undefined;
    if (integrationStatus != null) {
      prop = integrationStatus.approvable_bot_permissions;
    }
    if (prop == null) {
      prop = null;
    }
    prop1 = undefined;
    if (integrationStatus != null) {
      prop1 = integrationStatus.approved_bot_permissions;
    }
    if (prop1 == null) {
      prop1 = null;
    }
    return obj;
  }, items1);
  const guildId = stateFromStoresObject.guildId;
  requested = stateFromStoresObject.requested;
  const approved = stateFromStoresObject.approved;
  const unread = stateFromStoresObject.unread;
  let obj2 = require("get initialized");
  const items2 = [ConjureProjectStore, closure_8, closure_7, PermissionStore];
  const items3 = [guildId, arg0];
  const stateFromStoresObject1 = obj2.useStateFromStoresObject(items2, () => {
    let canResult;
    let guildPermissions;
    let tmp12;
    let guild = null;
    if (null != guildId) {
      guild = GuildStore.getGuild(tmp);
    }
    const project = ConjureProjectStore.getProject(closure_0);
    let str;
    if (guild != null) {
      str = guild.name;
    }
    if (str == null) {
      str = "";
    }
    const obj = { serverName: str, canChange: canResult, heldFlags: guildPermissions, everyoneFlags: tmp12 };
    canResult = null != guild && null != project && PermissionStore.can(Permissions.MANAGE_GUILD, guild);
    if (canResult) {
      const obj2 = conjureAppInServer;
      canResult = obj2.canEditConjureProjectRole(project, guild);
    }
    guildPermissions = null;
    if (null != guild) {
      guildPermissions = PermissionStore.getGuildPermissions(guild);
    }
    tmp12 = null;
    if (null != guild) {
      const role = GuildRoleStore.getRole(guild.id, getGuildEveryoneRoleId(guild));
      let permissions;
      if (role != null) {
        permissions = role.permissions;
      }
      if (permissions == null) {
        permissions = null;
      }
      tmp12 = permissions;
    }
    return obj;
  }, items3);
  const heldFlags = stateFromStoresObject1.heldFlags;
  const everyoneFlags = stateFromStoresObject1.everyoneFlags;
  const items4 = [arg0, unread];
  ({ serverName, canChange } = stateFromStoresObject1);
  const effect = heldFlags.useEffect(() => {
    function read() {
      return obj(...arguments);
    }
    let obj = function _read() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c0 === 2) {
          c0 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp2 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c2;
          try {
            c0 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c0 = 3;
                throw value;
              } else if (arg0 === 2) {
                c0 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                c2 = 1;
                c1 = 2;
                c0 = 1;
                const obj5 = { value: obj2.getProject(c0), done: false };
                obj2 = closure_2_0(requested[11]);
                return obj5;
              }
            } else {
              if (1 === tmp3) {
                c2 = 0;
              } else if (arg0 === 1) {
                c0 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c0 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c2 = 0;
              }
              c0 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp7) {
            if (0 === c2) {
              c0 = 3;
              throw tmp7;
            } else {
              c1 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = unread;
    if (tmp) {
      const tmp2 = read();
    }
  }, items4);
  const items5 = [requested, approved, heldFlags, everyoneFlags];
  const memo = heldFlags.useMemo(() => {
    if (null != requested) {
      if (null != approved) {
        const tmp4 = requested;
        let deserializer = guildId(requested[12]);
        const deserializeResult = deserializer.deserialize(tmp);
        closure_0 = deserializeResult;
        const deserializer2 = guildId(requested[12]);
        const deserializeResult1 = deserializer2.deserialize(tmp2);
        let obj = guildId(requested[12]);
        const str = obj.combine(deserializeResult, deserializeResult1);
        const str1 = str.toString();
        let obj2 = closure_0(requested[13]);
        const result = obj2.conjureBotPermissionEntries(str1);
        return result.map((permission) => {
          let hasItem;
          let obj2;
          let obj3;
          let tmp7;
          permission = permission.permission;
          const name = permission.name;
          const deserializer = BigFlagUtilsAll;
          closure_0 = deserializer.deserialize(permission);
          const obj = { permission, name, allowed: obj2.has(deserializeResult1, closure_0), requested: obj3.has(closure_0, closure_0), held: hasItem, everyoneHas: tmp7 };
          obj2 = BigFlagUtilsAll;
          hasItem = null != heldFlags;
          obj3 = BigFlagUtilsAll;
          if (hasItem) {
            const tmpResult = BigFlagUtilsAll;
            hasItem = tmpResult.has(tmp4, closure_0);
          }
          tmp7 = null != everyoneFlags;
          if (tmp7) {
            const tmpResult3 = BigFlagUtilsAll;
            let hasItem1 = tmpResult3.has(tmp6, closure_0);
            if (!hasItem1) {
              const tmpResult4 = BigFlagUtilsAll;
              hasItem1 = tmpResult4.has(tmp6, Permissions.ADMINISTRATOR);
            }
            tmp7 = hasItem1;
          }
          return obj;
        });
      }
    }
    return null;
  }, items5);
  const tmp5 = approved(heldFlags.useState(null), 2);
  closure_7 = tmp5[1];
  const first = tmp5[0];
  let tmp7 = approved(heldFlags.useState(false), 2);
  closure_8 = tmp7[1];
  const first1 = tmp7[0];
  const useCallback = heldFlags.useCallback;
  _require = unread(function*(arg0, value) {
    const deny = arg0;
    let closure_1 = value;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        c6 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let obj5;
            let closure_2 = tmp;
            closure_1_7(deny);
            closure_1_8(false);
            c5 = 2;
            const updateConjureBotPermissions = deny(requested[11]).updateConjureBotPermissions;
            const tmp34 = deny(requested[11]);
            const tmp35 = deny;
            if (closure_1) {
              const obj4 = { allow: deny };
              obj5 = obj4;
            } else {
              obj5 = { deny };
            }
            c3 = 3;
            c6 = 1;
            const obj6 = { value: updateConjureBotPermissions(tmp35, obj5), done: false };
            return obj6;
          }
        } else if (1 === c3) {
          c5 = 0;
          closure_1_7(null);
          throw closure_4;
        } else {
          if (2 === c3) {
            c5 = 1;
            closure_1_8(true);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            closure_1_7(null);
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c5 = 1;
          }
          c5 = 0;
          closure_1_7(null);
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp19) {
        closure_4 = tmp19;
        if (0 === c5) {
          c6 = 3;
          throw tmp19;
        } else if (1 === tmp21) {
          c3 = 1;
        } else {
          c3 = 2;
        }
      }
    }
  });
  const items6 = [arg0];
  const callback = useCallback(function(arg0, arg1) {
    return closure_0(...arguments);
  }, items6);
  let obj3 = require("get initialized");
  const items7 = [ConjureProjectStore];
  const items8 = [arg0];
  let tmp10 = null;
  if (obj3.useStateFromStores(items7, () => null != ConjureProjectStore.getProject(closure_0), items8)) {
    tmp10 = null;
    if (null != guildId) {
      tmp10 = null;
      if (null != memo) {
        let obj4 = { settings: memo, serverName, canChange, changing: first, failed: first1, setAllowed: callback };
        tmp10 = obj4;
      }
    }
  }
  return tmp10;
};
