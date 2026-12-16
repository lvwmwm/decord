// Module ID: 19198
// Function ID: 19199
// Name: useConjurePreviewBot
// Dependencies: [32, 5, 19, 5174, 5242, 7934, 5489, 1071, 1114, 4451, 7887, 10948, 15299, 5490, 504, 2]
// Exports: conjurePreviewBotInstallFailedMessage, default, retryConjurePreviewBot

// Module 19198 (useConjurePreviewBot)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7887 */;
import useConjurePublishAction from "useConjurePublishAction" /* 10948 */;
import conjurePreviewBotConnection from "conjurePreviewBotConnection" /* 15299 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5174 */;
import PermissionStore from "PermissionStore" /* 5242 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7934 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import size from "module_2" /* 2 */;

let c4, c5, dependencyMap, importDefault, integrationStatus;

let obj = function _retryConjurePreviewBot() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp19Result;
    let tmp19Result2;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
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
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp4;
            const obj10 = conjureBotPermissions;
            const tmp18 = closure_1;
            if (obj10.approvesConjureProjectPermissions(integrationStatus.getIntegrationStatus(closure_0))) {
              c4 = 2;
              c5 = 1;
              const obj4 = { value: tmp19Result.requestConjurePreviewBot(closure_0), done: false };
              tmp19Result = conjurePreviewBotConnection;
              return obj4;
            } else {
              c4 = 1;
              c5 = 1;
              const obj5 = { value: tmp19Result2.requestConjureInstallConsent(closure_0, tmp18), done: false };
              tmp19Result2 = useConjurePublishAction;
              return obj5;
            }
          }
        } else {
          let tmp12;
          if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              tmp12 = "failed" !== value;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            integrationStatus = closure_131_9.getIntegrationStatus(closure_0);
            let prop;
            if (integrationStatus != null) {
              prop = integrationStatus.integration_installed;
            }
            tmp12 = true === prop;
          }
          c5 = 3;
          const obj7 = { value: tmp12, done: true };
          return obj7;
        }
      } catch (tmp13) {
        c5 = 3;
        throw tmp13;
      }
    }
  });
  return obj(...arguments);
};
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/conjure/preview/useConjurePreviewBot.tsx");

export default function useConjurePreviewBot(id, approvable_bot_permissions, arg2) {
  let closure_1;
  let tmp13;
  let tmp14;
  id = undefined;
  if (id != null) {
    id = id.id;
  }
  if (id == null) {
    id = null;
  }
  let install_scope;
  if (id != null) {
    install_scope = id.install_scope;
  }
  let usesPreviewAppResult = "guild" === install_scope && null != id.guild_id;
  if (usesPreviewAppResult) {
    obj = id(5490);
    usesPreviewAppResult = obj.usesPreviewApp(id);
  }
  if (usesPreviewAppResult) {
    let tmp7 = "bot" === arg2;
    if (!tmp7) {
      let str2;
      if (approvable_bot_permissions != null) {
        str2 = approvable_bot_permissions.approvable_bot_permissions;
      }
      if (str2 == null) {
        str2 = "0";
      }
      tmp7 = "0" !== str2;
    }
    usesPreviewAppResult = tmp7;
  }
  if (usesPreviewAppResult) {
    let preview_ready;
    if (approvable_bot_permissions != null) {
      preview_ready = approvable_bot_permissions.preview_ready;
    }
    usesPreviewAppResult = true === preview_ready;
  }
  if (usesPreviewAppResult) {
    const obj2 = id(7887);
    usesPreviewAppResult = obj2.approvesConjureProjectPermissions(approvable_bot_permissions);
  }
  const items = [ConjureConnectionStore];
  const items1 = [id];
  const obj3 = id(504);
  let stateFromStores = obj3.useStateFromStores(items, () => {
    const isPreviewBotReadyResult = null != id && ConjureConnectionStore.isPreviewBotReady(tmp);
    return isPreviewBotReadyResult;
  }, items1);
  [tmp13, tmp14] = react.useState(null);
  importDefault = tmp14;
  _slicedToArray(react.useState(null), 2);
  const obj4 = react;
  if (stateFromStores) {
    stateFromStores = null != id;
  }
  if (stateFromStores) {
    stateFromStores = tmp13 !== id;
  }
  if (stateFromStores) {
    tmp14(id);
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = tmp13 !== id;
  }
  dependencyMap = usesPreviewAppResult;
  const items2 = [usesPreviewAppResult, id];
  const effect = obj4.useEffect(() => {
    let closure_0;
    let timeout;
    const tmp = closure_2;
    if (tmp) {
      if (null != timeout) {
        const _setTimeout = setTimeout;
        timeout = setTimeout(() => closure_1_1(closure_0), id(dependencyMap[12]).CONJURE_PREVIEW_BOT_WAIT_MS);
        return () => clearTimeout(closure_0);
      }
    }
  }, items2);
  return usesPreviewAppResult;
};
export function conjurePreviewBotInstallFailedMessage(arg0, arg1) {
  let tmp = null;
  if (null != arg0) {
    const project = ConjureProjectStore.getProject(arg0);
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    tmp = guild_id;
  }
  if (tmp == null) {
    tmp = arg1;
  }
  let guild = null;
  if (null != tmp) {
    guild = GuildStore.getGuild(tmp);
  }
  if (null != guild) {
    let stringResult;
    if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
      const intl2 = intl3.intl;
      stringResult = intl2.string(_modDef4451.omAJZf);
    }
    return stringResult;
  }
  const intl = intl3.intl;
  stringResult = intl.string(_modDef4451.ThLkCA);
}
export function retryConjurePreviewBot() {
  return obj(...arguments);
}
