// Module ID: 19260
// Function ID: 19261
// Name: conjureAdminUnpublish
// Dependencies: [5, 19, 2172, 7923, 5241, 5174, 5242, 1390, 5489, 7922, 504, 7933, 12677, 2]
// Exports: conjureAdminUnpublishTarget, useConjureAdminUnpublishLookup, useConjureAdminUnpublishTarget

// Module 19260 (conjureAdminUnpublish)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5489 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2172 */;
import UserProfileStore from "UserProfileStore" /* 7923 */;
import GuildChannelStore from "GuildChannelStore" /* 5241 */;
import GuildStore from "GuildStore" /* 5174 */;
import PermissionStore from "PermissionStore" /* 5242 */;
import UserStore from "UserStore" /* 1390 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c1, c2, guild;

let obj = function _loadBotServers() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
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
      let c3;
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            c3 = 1;
            c2 = 2;
            c1 = 1;
            const obj5 = { value: obj2.fetchProfile(closure_0, { withMutualGuilds: true }), done: false };
            obj2 = require("UserActionCreators");
            return obj5;
          }
        } else {
          if (1 === tmp3) {
            c3 = 0;
          } else if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c1 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          c1 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp7) {
        if (0 === c3) {
          c1 = 3;
          throw tmp7;
        } else {
          c2 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const isProjectOwner = ConjureProjectStore2.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/projects/conjureAdminUnpublish.tsx");

export function conjureAdminUnpublishTarget(project, removeTarget) {
  let tmp = null;
  if (null != removeTarget) {
    tmp = null;
    if (removeTarget.canRemoveBot) {
      tmp = null;
      if (!isProjectOwner(project)) {
        tmp = removeTarget;
      }
    }
  }
  return tmp;
}
export function useConjureAdminUnpublishLookup(id) {
  let stateFromStores;
  _require = id;
  const items = [ConjureProjectStore, UserStore, GuildStore, GuildChannelStore, ApplicationStore, UserProfileStore, PermissionStore];
  const items1 = [id];
  obj = require("get initialized");
  stateFromStores = obj.useStateFromStores(items, () => {
    project = null;
    if (null != closure_0) {
      project = project.getProject(tmp);
    }
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    guild = null;
    if (null != guild_id) {
      guild = guild.getGuild(project.guild_id);
    }
    let tmp7 = null;
    if (null != project) {
      tmp7 = null;
      if (null != guild) {
        tmp7 = null;
        if (!isProjectOwner(project)) {
          const supported_surfaces = project.supported_surfaces;
          let num;
          if (supported_surfaces != null) {
            num = supported_surfaces.length;
          }
          if (num == null) {
            num = 0;
          }
          tmp7 = null;
          if (0 !== num) {
            tmp7 = null;
            obj = closure_0(conjureRemoveTarget[9]);
            if ("in_server" !== obj.readConjureAppServerPresence(project)) {
              const tmp9Result = closure_0(conjureRemoveTarget[9]);
              const result = tmp9Result.conjureProductionBotUserId(project);
              let tmp13 = null;
              if (null == mutualGuilds.getMutualGuilds(result)) {
                let tmp14 = null;
                const tmp9Result2 = closure_0(conjureRemoveTarget[9]);
                if (tmp9Result2.canRemoveConjureBot(guild, result)) {
                  tmp14 = result;
                }
                tmp13 = tmp14;
              }
              tmp7 = tmp13;
            }
          }
        }
      }
    }
    return tmp7;
  }, items1);
  const items2 = [stateFromStores];
  const effect = react.useEffect(() => {
    function loadBotServers() {
      return closure_1_12(...arguments);
    }
    if (null != stateFromStores) {
      loadBotServers(tmp);
    }
  }, items2);
}
export function useConjureAdminUnpublishTarget(id) {
  let conjureRemoveTarget;
  let mutualGuilds;
  _require = id;
  obj = require("get initialized");
  const items = [ConjureProjectStore, UserStore, GuildStore, GuildChannelStore, ApplicationStore, UserProfileStore, PermissionStore];
  const items1 = [id];
  const stateFromStores = obj.useStateFromStores(items, () => {
    project = null;
    if (null != closure_0) {
      project = project.getProject(tmp);
    }
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    guild = null;
    if (null != guild_id) {
      guild = guild.getGuild(project.guild_id);
    }
    let tmp7 = null;
    if (null != project) {
      tmp7 = null;
      if (null != guild) {
        tmp7 = null;
        if (!isProjectOwner(project)) {
          const supported_surfaces = project.supported_surfaces;
          let num;
          if (supported_surfaces != null) {
            num = supported_surfaces.length;
          }
          if (num == null) {
            num = 0;
          }
          tmp7 = null;
          if (0 !== num) {
            tmp7 = null;
            obj = closure_0(conjureRemoveTarget[9]);
            if ("in_server" !== obj.readConjureAppServerPresence(project)) {
              const tmp9Result = closure_0(conjureRemoveTarget[9]);
              const result = tmp9Result.conjureProductionBotUserId(project);
              let tmp13 = null;
              if (null == mutualGuilds.getMutualGuilds(result)) {
                let tmp14 = null;
                const tmp9Result2 = closure_0(conjureRemoveTarget[9]);
                if (tmp9Result2.canRemoveConjureBot(guild, result)) {
                  tmp14 = result;
                }
                tmp13 = tmp14;
              }
              tmp7 = tmp13;
            }
          }
        }
      }
    }
    return tmp7;
  }, items1);
  const items2 = [stateFromStores];
  const effect = react.useEffect(() => {
    function loadBotServers() {
      return closure_1_12(...arguments);
    }
    if (null != stateFromStores) {
      loadBotServers(tmp);
    }
  }, items2);
  const obj2 = require("conjureRemoveApp");
  conjureRemoveTarget = obj2.useConjureRemoveTarget(id);
  const items3 = [ConjureProjectStore];
  const items4 = [id, conjureRemoveTarget];
  const obj3 = require("get initialized");
  return obj3.useStateFromStores(items3, () => {
    project = null;
    if (null != id) {
      project = ConjureProjectStore.getProject(tmp);
    }
    let tmp4 = null;
    if (null != project) {
      let tmp6 = null;
      if (null != conjureRemoveTarget) {
        tmp6 = null;
        if (conjureRemoveTarget.canRemoveBot) {
          tmp6 = null;
          if (!isProjectOwner(project)) {
            tmp6 = tmp5;
          }
        }
      }
      tmp4 = tmp6;
    }
    return tmp4;
  }, items4);
}
