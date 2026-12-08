// Module ID: 12431
// Function ID: 12432
// Name: conjureRemoveApp
// Dependencies: [19, 2170, 7791, 5119, 5101, 5060, 5121, 5131, 1389, 7769, 5373, 1071, 7790, 5807, 504, 12, 6583, 1113, 4340, 10793, 2]
// Exports: conjureDeleteProjectBody, conjureDeleteProjectItems, conjureRemoveAppKeptChannels, conjureTitleWithAppTag, isPublishedConjureUserApp, useConjureRemoveTarget, useIsPublishedConjureUserApp

// Module 12431 (conjureRemoveApp)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import useChannelName from "useChannelName" /* 5807 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6583 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10793 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;
import UserProfileStore from "UserProfileStore" /* 7791 */;
import GuildChannelStore from "GuildChannelStore" /* 5119 */;
import GuildMemberStore from "GuildMemberStore" /* 5101 */;
import GuildStore from "GuildStore" /* 5060 */;
import PermissionStore from "PermissionStore" /* 5121 */;
import RelationshipStore from "RelationshipStore" /* 5131 */;
import UserStore from "UserStore" /* 1389 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7769 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5373 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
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
      const obj = found(7790);
      tmp5 = "in_server" === obj.readConjureAppServerPresence(project);
    }
    if (tmp5) {
      const obj2 = found(7790);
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
      canRemoveConjureBot = found(7790).canRemoveConjureBot;
      found(7790);
      canRemoveConjureBot2Result = null == project.preview_application_id;
      tmp6Result4 = found(7790);
      if (!canRemoveConjureBot2Result) {
        const canRemoveConjureBot2 = found(7790).canRemoveConjureBot;
        found(7790);
        const tmp6Result6 = found(7790);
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
const Permissions = Constants.Permissions;
let items = [ConjureProjectStore, GuildStore, GuildChannelStore, GuildMemberStore, UserProfileStore, ApplicationStore, PermissionStore, UserStore, RelationshipStore];
let closure_16 = [];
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
            tmp5 = closure_2_16;
          }
          return tmp5;
        }
      }
    }
    return closure_2_16;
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
    const listFormat = new Intl.ListFormat(intl2.intl.currentLocale, { type: "conjunction" });
    const formatResult = listFormat.format(keptChannelNames.map((item) => "#" + item));
    const intl = intl2.intl;
    const obj = { channels: formatResult };
    return intl.formatToPlainString(_modDef4340.pE4Cec, obj);
  }
}
export function conjureTitleWithAppTag(arg0) {
  return arg0;
}
export function conjureDeleteProjectBody(target) {
  let appName;
  let guildName;
  ({ appName, guildName } = target);
  const intl = intl2.intl;
  return intl.formatToPlainString(_modDef4340["9CvVB9"], { app, server });
}
export function isPublishedConjureUserApp(project, publishStatus) {
  let isConjureLiveResult = "user" === project.install_scope && null != publishStatus;
  if (isConjureLiveResult) {
    const obj = ConjurePublishTypes;
    isConjureLiveResult = obj.isConjureLive(publishStatus.publishState);
  }
  return isConjureLiveResult;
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
