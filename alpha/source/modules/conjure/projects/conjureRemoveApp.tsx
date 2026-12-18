// Module ID: 12773
// Function ID: 12774
// Name: conjureRemoveApp
// Dependencies: [19, 2173, 7953, 5258, 5240, 5191, 5259, 5269, 1391, 7925, 5481, 1071, 7952, 5952, 504, 12, 6730, 1114, 4462, 5482, 10959, 2]
// Exports: conjureDeleteProjectBody, conjureDeleteProjectItems, conjureRemoveAppKeptChannels, conjureTitleWithAppTag, conjureUnpublishAppBody, isPublishedConjureUserApp, useConjureRemoveTarget, useIsOwnedConjureServerApp, useIsPublishedConjureUserApp

// Module 12773 (conjureRemoveApp)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5481 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5482 */;
import useChannelName from "useChannelName" /* 5952 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6730 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10959 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import UserProfileStore from "UserProfileStore" /* 7953 */;
import GuildChannelStore from "GuildChannelStore" /* 5258 */;
import GuildMemberStore from "GuildMemberStore" /* 5240 */;
import GuildStore from "GuildStore" /* 5191 */;
import PermissionStore from "PermissionStore" /* 5259 */;
import RelationshipStore from "RelationshipStore" /* 5269 */;
import UserStore from "UserStore" /* 1391 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7925 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require;

function readConjureRemoveTarget(project) {
  let canRemoveConjureBot;
  let canRemoveConjureBot2Result;
  let constants;
  let found1;
  let name;
  let tmp10;
  let tmp6Result4;
  let guild_id = arg1;
  if (arg1 === undefined) {
    guild_id = project.guild_id;
  }
  let found;
  let guild = null;
  if (null != guild_id) {
    guild = GuildStore.getGuild(guild_id);
  }
  if (null != guild) {
    let tmp5 = guild.id === project.guild_id;
    if (tmp5) {
      const obj = found(7952);
      tmp5 = "in_server" === obj.readConjureAppServerPresence(project);
    }
    if (tmp5) {
      const obj2 = found(7952);
      const result = obj2.findConjureAppChannels(guild.id, project.application_id);
      found = result.filter((item) => PermissionStore.can(constants.MANAGE_CHANNELS, item));
      const obj5 = { projectName: project.name, appName: name, previewAppName: tmp10, guildId: null, guildName: null, channelNames: found.map(channelName), keptChannelNames: found1.map(channelName), canRemoveBot: canRemoveConjureBot(guild, tmp6Result4.conjureProductionBotUserId(project)), canRemovePreviewBot: canRemoveConjureBot2Result };
      const application = ApplicationStore.getApplication(project.application_id);
      name = undefined;
      const obj4 = ApplicationStore;
      if (application != null) {
        name = application.name;
      }
      if (name == null) {
        name = project.name;
      }
      tmp10 = null;
      if (null != project.preview_application_id) {
        tmp10 = null;
        if (guild.id === project.guild_id) {
          const application1 = obj4.getApplication(project.preview_application_id);
          let name1;
          if (application1 != null) {
            name1 = application1.name;
          }
          if (name1 == null) {
            const _HermesInternal = HermesInternal;
            name1 = "" + project.name + " (Preview)";
          }
          tmp10 = name1;
        }
      }
      ({ id: obj3.guildId, name: obj3.guildName } = guild);
      found1 = result.filter((item) => !found.includes(item));
      canRemoveConjureBot = found(7952).canRemoveConjureBot;
      found(7952);
      canRemoveConjureBot2Result = null == project.preview_application_id;
      tmp6Result4 = found(7952);
      if (!canRemoveConjureBot2Result) {
        const canRemoveConjureBot2 = found(7952).canRemoveConjureBot;
        found(7952);
        const tmp6Result6 = found(7952);
        canRemoveConjureBot2Result = canRemoveConjureBot2(guild, tmp6Result6.conjurePreviewBotUserId(project));
      }
      return obj5;
    }
  }
  return null;
}
function channelName(channel) {
  const obj = useChannelName;
  return obj.computeChannelName(channel, UserStore, RelationshipStore);
}
const isProjectOwner = ConjureProjectStore2.isProjectOwner;
const Permissions = Constants.Permissions;
let items = [ConjureProjectStore, GuildStore, GuildChannelStore, GuildMemberStore, UserProfileStore, ApplicationStore, PermissionStore, UserStore, RelationshipStore];
let closure_17 = [];
let result = size.fileFinishedImporting("modules/conjure/projects/conjureRemoveApp.tsx");

export { readConjureRemoveTarget };
export function useConjureRemoveTarget(id) {
  let guild;
  _require = id;
  let obj = require("get initialized");
  items = [ConjureProjectStore, ApplicationStore, GuildMemberStore, GuildStore];
  let items1 = [id];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let member;
    let tmp;
    project = null;
    if (null != closure_0) {
      project = project.getProject(tmp);
    }
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    if (null != project) {
      if (null != guild_id) {
        if (null != guild.getGuild(guild_id)) {
          let tmp5;
          items = [, ];
          const obj2 = closure_0(dependencyMap[12]);
          items[0] = obj2.conjureProductionBotUserId(project);
          const obj3 = closure_0(dependencyMap[12]);
          items[1] = obj3.conjurePreviewBotUserId(project);
          const found = items.filter((item) => {
            const tmp = null != item && null == member.getMember(guild_id, item);
            return tmp;
          });
          if (found.length > 0) {
            const items1 = [{ guildId: guild_id, botUserIds: found }];
            tmp5 = items1;
            const obj = { guildId: guild_id, botUserIds: found };
          } else {
            tmp5 = closure_2_17;
          }
          return tmp5;
        }
      }
    }
    return closure_2_17;
  }, items1, require("module_12").isEqual);
  const items2 = [stateFromStores];
  const effect = react.useEffect(() => {
    let botUserIds;
    let guildId;
    const iter = stateFromStores[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      ({ guildId, botUserIds } = nextResult);
      let obj = GuildActionCreatorsDefault;
      let membersById = obj.requestMembersById(guildId, botUserIds, false);
      continue;
    }
  }, items2);
  let obj2 = require("get initialized");
  const items3 = [id];
  return obj2.useStateFromStores(items, () => {
    project = null;
    if (null != id) {
      project = ConjureProjectStore.getProject(tmp);
    }
    let tmp4 = null;
    if (null != project) {
      tmp4 = readConjureRemoveTarget(project);
    }
    return tmp4;
  }, items3, require("module_12").isEqual);
}
export function conjureDeleteProjectItems(target) {
  function conjurePreviewAppItem(previewAppName) {
    previewAppName = previewAppName.previewAppName;
    let tmp = null;
    if (null != previewAppName) {
      tmp = { key: "preview-app", kind: "app", label: previewAppName };
      const obj = { key: "preview-app", kind: "app", label: previewAppName };
    }
    return tmp;
  }
  let obj = { key: "project", kind: "project", label: target.projectName };
  items = [obj];
  const iter = target.channelNames[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let obj2 = { key: "channel:" + nextResult, kind: "channel", label: "#" + nextResult };
    let _HermesInternal = HermesInternal;
    let push = items.push;
    let _HermesInternal2 = HermesInternal;
    let arr = push(obj2);
    continue;
  }
  const tmp3 = conjurePreviewAppItem(target);
  if (null != tmp3) {
    items.push(tmp3);
  }
  return items;
}
export function conjureRemoveAppKeptChannels(target) {
  const keptChannelNames = target.keptChannelNames;
  if (0 === keptChannelNames.length) {
    return null;
  } else {
    const _Intl = Intl;
    const self = this;
    const self2 = this;
    const listFormat = new Intl.ListFormat(intl3.intl.currentLocale, { type: "conjunction" });
    const formatResult = listFormat.format(keptChannelNames.map((item) => "#" + item));
    const intl = intl3.intl;
    const obj = { channels: formatResult };
    return intl.formatToPlainString(_modDef4462.pE4Cec, obj);
  }
}
export function conjureTitleWithAppTag(arg0) {
  return arg0;
}
export function conjureDeleteProjectBody(target) {
  let appName;
  let guildName;
  ({ appName, guildName } = target);
  const intl = intl3.intl;
  return intl.formatToPlainString(_modDef4462["9CvVB9"], { app, server });
}
export function conjureUnpublishAppBody(project) {
  if ("guild" === project.install_scope) {
    const intl2 = intl3.intl;
    return intl2.string(_modDef4462["6upWvS"]);
  } else {
    let wve4kB;
    const supported_surfaces = project.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
    }
    const intl = intl3.intl;
    const string = intl.string;
    if (true === hasItem) {
      wve4kB = _modDef4462["2v0NoQ"];
    } else {
      wve4kB = _modDef4462.wve4kB;
    }
    return string(wve4kB);
  }
}
export function isPublishedConjureUserApp(install_scope, publishStatus) {
  let isConjureLiveResult = "user" === install_scope.install_scope && null != publishStatus;
  if (isConjureLiveResult) {
    const obj = ConjurePublishTypes;
    isConjureLiveResult = obj.isConjureLive(publishStatus.publishState);
  }
  return isConjureLiveResult;
}
export function useIsOwnedConjureServerApp(arg0) {
  let closure_0;
  _require = arg0;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    let project = null;
    if (null != closure_0) {
      project = ConjureProjectStore.getProject(tmp);
    }
    const tmp4 = null != project && isProjectOwner(project) && "guild" === project.install_scope;
    return tmp4;
  }, items1);
}
export function useIsPublishedConjureUserApp(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("get initialized");
  items = [ConjureProjectStore, ConjurePublishStatusStore];
  const items1 = [arg0];
  return obj.useStateFromStores(items, () => {
    let project = null;
    if (null != closure_0) {
      project = ConjureProjectStore.getProject(tmp);
    }
    let tmp4 = null != project;
    if (tmp4) {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(project.id);
      let isConjureLiveResult = "user" === project.install_scope && null != publishStatus;
      if (isConjureLiveResult) {
        const obj = ConjurePublishTypes;
        isConjureLiveResult = obj.isConjureLive(publishStatus.publishState);
      }
      tmp4 = isConjureLiveResult;
    }
    return tmp4;
  }, items1);
}
