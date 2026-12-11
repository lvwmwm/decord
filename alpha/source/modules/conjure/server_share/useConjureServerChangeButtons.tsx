// Module ID: 19409
// Function ID: 19410
// Name: useConjureServerChangeButtons
// Dependencies: [5113, 7806, 5425, 4381, 504, 1113, 5427, 19141, 2]
// Exports: default

// Module 19409 (useConjureServerChangeButtons)
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5425 */;
import GuildStore from "GuildStore" /* 5113 */;
import ConjureChatStore from "ConjureChatStore" /* 7806 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, closure_0, dependencyMap, guild, importDefault;

const isProjectOwner = ConjureProjectStore2.isProjectOwner;
let obj = { add_to_server: _modDef4381["7SD3ul"], remove_from_server: _modDef4381.ErhKil, change_server: _modDef4381["1E5/ay"] };
let obj2 = { add_to_server: _modDef4381["Wy+mGW"], remove_from_server: _modDef4381.vUWHZe, change_server: _modDef4381.MfnSEe };
let result = size.fileFinishedImporting("modules/conjure/server_share/useConjureServerChangeButtons.tsx");

export default function useConjureServerChangeButtons(arg0, action) {
  let formatToPlainStringResult;
  let intl2;
  let stringResult;
  _require = arg0;
  importDefault = action;
  obj = require("get initialized");
  let items = [ConjureProjectStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(closure_0), items1);
  obj2 = require("conjureServerProject");
  const result = obj2.conjureServerProjectGuildId(stateFromStores);
  dependencyMap = result;
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  let guild_id = result;
  if ("remove_from_server" === action.action) {
    guild_id = action.guild_id;
  }
  const items2 = [GuildStore];
  const items3 = [guild_id];
  const tmpResult = require("get initialized");
  let stateFromStores1 = tmpResult.useStateFromStores(items2, () => {
    guild = guild.getGuild(guild_id);
    let name;
    if (guild != null) {
      name = guild.name;
    }
    return name;
  }, items3);
  if (stateFromStores1 == null) {
    const intl = tmp(1113).intl;
    stateFromStores1 = intl.string(_modDef4381["6bhivN"]);
  }
  const tmpResult4 = require("useConjureProjectServerChange");
  let tmp8 = tmpResult4.useConjureProjectServerCandidates(arg0).length > 0;
  const items4 = [ConjureChatStore];
  const items5 = [arg0, action];
  const tmpResult5 = require("get initialized");
  const stateFromStores2 = tmpResult5.useStateFromStores(items4, () => {
    function isLatestServerChange(messages, keep_label) {
      closure_0 = keep_label;
      const findIndexResult = messages.findIndex((serverChange) => serverChange.serverChange === keep_label);
      if (-1 === findIndexResult) {
        return false;
      } else {
        let trimmed;
        if (keep_label.keep_label != null) {
          trimmed = str5.trim();
        }
        const substr = messages.slice(findIndexResult + 1);
        const iter = substr[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp8 = nextResult;
          if (null != nextResult.serverChange) {
            iter.return();
            let flag3 = false;
            return false;
          } else {
            let projectEvent = tmp8.projectEvent;
            let type;
            if (projectEvent != null) {
              type = projectEvent.type;
            }
            if ("app_removed" === type) {
              iter.return();
              let flag2 = false;
              return false;
            } else {
              if (null != trimmed) {
                if ("" !== trimmed) {
                  if ("user" === tmp8.role) {
                    let str4 = tmp8.content;
                    if (str4.trim() === trimmed) {
                      iter.return();
                      let flag = false;
                      return false;
                    }
                  }
                }
              }
              continue;
            }
          }
        }
        return true;
      }
    }
    return isLatestServerChange(ConjureChatStore.getMessages(closure_0), action);
  }, items5);
  const items6 = [ConjureChatStore];
  const items7 = [arg0, action, result];
  const tmpResult6 = require("get initialized");
  let tmp10 = tmpResult6.useStateFromStores(items6, () => {
    function doneLineHolds(messages, action, result) {
      closure_0 = action;
      const findIndexResult = messages.findIndex((serverChange) => serverChange.serverChange === action);
      if (-1 === findIndexResult) {
        return false;
      } else {
        const items = [];
        const substr = messages.slice(findIndexResult + 1);
        const iter = substr[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp5 = nextResult;
          if (null != nextResult.serverChange) {
            iter.return();
            let flag = false;
            return false;
          } else {
            let projectEvent = tmp5.projectEvent;
            let type;
            if (projectEvent != null) {
              type = projectEvent.type;
            }
            if ("app_removed" === type) {
              let arr = items.push(tmp5.projectEvent);
            }
            continue;
          }
        }
        if ("add_to_server" === action.action) {
          return 0 === items.length;
        } else {
          if ("remove_from_server" === action.action) {
            if (0 === items.length) {
              return true;
            }
          }
          if (1 !== items.length) {
            return false;
          } else {
            let tmp12;
            const first = items[0];
            if ("change_server" === action.action) {
              let tmp14 = null != result && first.moved_to_guild_id === result;
              if (tmp14) {
                tmp14 = null == action.guild_id || first.guild_id === action.guild_id;
              }
              tmp12 = tmp14;
            } else {
              tmp12 = null == first.moved_to_guild_id && first.guild_id === action.guild_id;
            }
            return tmp12;
          }
        }
      }
    }
    return doneLineHolds(ConjureChatStore.getMessages(closure_0), action, dependencyMap);
  }, items7) && null != stateFromStores;
  let tmp11 = "guild" === install_scope;
  if (tmp10) {
    let tmp12 = tmp11;
    if ("remove_from_server" === action.action) {
      tmp12 = !tmp11;
    }
    tmp10 = tmp12;
  }
  let tmp13 = "add_to_server" === action.action || null == action.guild_id || result === action.guild_id;
  let tmp14 = null != stateFromStores;
  if (tmp14) {
    let tmp15 = tmp11;
    if ("add_to_server" === action.action) {
      tmp15 = !tmp11;
    }
    tmp14 = tmp15;
  }
  if (tmp14) {
    tmp14 = tmp13;
  }
  if (tmp14) {
    tmp14 = !tmp10;
  }
  let tmp16 = null != stateFromStores;
  if (tmp16) {
    tmp16 = isProjectOwner(stateFromStores);
  }
  let tmp19 = null;
  if (tmp14) {
    tmp19 = null;
    if (tmp16) {
      let tmp20 = "remove_from_server" !== tmp18;
      const obj3 = { kind: action.action, label: intl2.string(obj[action.action]), disabled: tmp20 };
      intl2 = tmp(1113).intl;
      if (tmp20) {
        tmp20 = !tmp8;
      }
      tmp19 = obj3;
    }
  }
  if (tmp14) {
    if (!tmp16) {
      const intl3 = tmp(1113).intl;
      stringResult = intl3.string(_modDef4381.Kt9exT);
    }
    const obj4 = { project: stateFromStores, action: tmp19, latest: stateFromStores2, done: formatToPlainStringResult, note: stringResult };
    formatToPlainStringResult = null;
    if (tmp10) {
      const intl5 = tmp(1113).intl;
      const obj5 = { server: stateFromStores1 };
      formatToPlainStringResult = intl5.formatToPlainString(obj2[action.action], obj5);
    }
    return obj4;
  }
  let disabled;
  if (tmp19 != null) {
    disabled = tmp19.disabled;
  }
  stringResult = null;
  if (true === disabled) {
    const intl4 = tmp(1113).intl;
    stringResult = intl4.string(_modDef4381.NXvmoQ);
  }
};
