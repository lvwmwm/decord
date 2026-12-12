// Module ID: 10872
// Function ID: 10873
// Name: pickPrimaryRemixDestination
// Dependencies: [5424, 7851, 2]
// Exports: pickPrimaryRemixDestination

// Module 10872 (pickPrimaryRemixDestination)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5424 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/destinations/pickPrimaryRemixDestination.tsx");

export function pickPrimaryRemixDestination(arg0) {
  let appChannelId;
  let canManageGuild;
  let guildId;
  let project;
  let tmp3Result;
  let tmp7;
  ({ project, guildId, appChannelId, canManageGuild } = arg0);
  if (canManageGuild === undefined) {
    canManageGuild = false;
  }
  if (null != guildId) {
    if (null != appChannelId) {
      return { type: "app_channel", guildId, channelId: appChannelId };
    }
  }
  let supported_surfaces;
  if (project != null) {
    supported_surfaces = project.supported_surfaces;
  }
  if (supported_surfaces == null) {
    supported_surfaces = [];
  }
  if (null != project) {
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET)) {
      let obj4;
      if (null != guildId) {
        obj4 = { guildId };
        const obj3 = { guildId };
      } else {
        obj4 = {};
      }
      const obj5 = { type: "profile_widget", applicationId: project.application_id };
      const merged = Object.assign(obj4);
      tmp7 = obj5;
    }
    return tmp7;
  }
  if (null != project) {
    const tmp3 = require;
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.BOT)) {
      const obj6 = { type: "bot_dm", botUserId: tmp3Result.conjureProductionBotUserId(project) };
      tmp7 = obj6;
      tmp3Result = tmp3(7851);
    }
  }
  if (null != guildId) {
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD)) {
      if (canManageGuild) {
        tmp7 = { type: "automod", guildId };
        const obj7 = { type: "automod", guildId };
      }
    }
  }
  tmp7 = null;
  if (null != guildId) {
    tmp7 = { type: "server", guildId };
    const obj = { type: "server", guildId };
  }
}
