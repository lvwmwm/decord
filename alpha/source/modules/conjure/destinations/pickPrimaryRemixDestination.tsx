// Module ID: 11330
// Function ID: 11331
// Name: pickPrimaryRemixDestination
// Dependencies: [5553, 8026, 2]
// Exports: pickPrimaryRemixDestination

// Module 11330 (pickPrimaryRemixDestination)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/destinations/pickPrimaryRemixDestination.tsx");

export function pickPrimaryRemixDestination(canOpenOverlay) {
  let appChannelId;
  let canManageGuild;
  let guildId;
  let obj;
  let project;
  let tmp3Result;
  ({ project, guildId, appChannelId, canManageGuild } = canOpenOverlay);
  if (canManageGuild === undefined) {
    canManageGuild = false;
  }
  let flag = canOpenOverlay.canOpenOverlay;
  if (flag === undefined) {
    flag = false;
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
      obj = obj5;
    }
    return obj;
  }
  if (null != project) {
    const tmp3 = require;
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.BOT)) {
      const obj6 = { type: "bot_dm", botUserId: tmp3Result.conjureProductionBotUserId(project) };
      obj = obj6;
      tmp3Result = tmp3(8026);
    }
  }
  if (null != guildId) {
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD)) {
      if (canManageGuild) {
        obj = { type: "automod", guildId };
        const obj7 = { type: "automod", guildId };
      }
    }
  }
  obj = null;
  if (flag) {
    obj = null;
    if (null != project) {
      obj = null;
      if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.OVERLAY)) {
        obj = { type: "overlay" };
      }
    }
  }
}
