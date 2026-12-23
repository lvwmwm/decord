// Module ID: 13934
// Function ID: 13935
// Name: GuildDismissibleContentUtils
// Dependencies: [1234, 1071, 5245, 1081, 5233, 504, 5231, 1259, 5234, 2]
// Exports: isContentDismissed, markContentAsDismissed, unmarkContentAsDismissed, useIsContentDismissed

// Module 13934 (GuildDismissibleContentUtils)
import Constants from "Constants" /* 1071 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import Uint8ArrayUtils from "Uint8ArrayUtils" /* 5233 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5245 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault;

const AnalyticEvents = Constants.AnalyticEvents;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const UserSettingsDelay = UserSettingsConstants.UserSettingsDelay;
let result = size.fileFinishedImporting("modules/guild_dismissible_content/GuildDismissibleContentUtils.tsx");

export function isContentDismissed(GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, arg1) {
  const dismissedGuildContent = UserSettingsProtoStore.getDismissedGuildContent(arg1);
  let hasBitResult = null != dismissedGuildContent;
  if (hasBitResult) {
    const obj = Uint8ArrayUtils;
    hasBitResult = obj.hasBit(dismissedGuildContent, GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK);
  }
  return hasBitResult;
}
export function useIsContentDismissed(arg0, arg1) {
  let closure_0;
  _require = arg0;
  let closure_1 = arg1;
  let obj = require("get initialized");
  const items = [UserSettingsProtoStore];
  return obj.useStateFromStores(items, () => {
    const dismissedGuildContent = UserSettingsProtoStore.getDismissedGuildContent(closure_1);
    let hasBitResult = null != dismissedGuildContent;
    const tmp = closure_0;
    if (hasBitResult) {
      const obj = Uint8ArrayUtils;
      hasBitResult = obj.hasBit(dismissedGuildContent, tmp);
    }
    return hasBitResult;
  });
}
export function markContentAsDismissed(GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, guildId, arg2, AUTO_DISMISS) {
  let c0;
  _require = true;
  importDefault = GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK;
  dependencyMap = guildId;
  const obj = require("UserSettingsProtoActionCreators");
  const result = obj.updateUserGuildSettings(guildId, (dismissedGuildContent) => {
    dismissedGuildContent = UserSettingsProtoStore.getDismissedGuildContent(guildId);
    let hasBitResult = null != dismissedGuildContent;
    if (hasBitResult) {
      const obj = Uint8ArrayUtils;
      hasBitResult = obj.hasBit(dismissedGuildContent, tmp);
    }
    if (!c0) {
      const tmp9 = Uint8ArrayUtils;
      dismissedGuildContent.dismissedGuildContent = c0 ? tmp9.addBit : tmp9.removeBit(dismissedGuildContent.dismissedGuildContent, dc);
    }
    return false;
  }, UserSettingsDelay.INFREQUENT_USER_ACTION);
  const tmp = _require;
  const tmp4 = arg2;
  if (tmp4) {
    let UNKNOWN = AUTO_DISMISS;
    const obj2 = { type: tmp(5234).DismissibleGuildContent[GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK], guild_id: guildId, action: UNKNOWN };
    const track = AnalyticsUtilsDefault.track;
    const DISMISSIBLE_CONTENT_DISMISSED = AnalyticEvents.DISMISSIBLE_CONTENT_DISMISSED;
    AnalyticsUtilsDefault;
    if (AUTO_DISMISS == null) {
      UNKNOWN = ContentDismissActionType.UNKNOWN;
    }
    track(DISMISSIBLE_CONTENT_DISMISSED, obj2);
  }
}
export function unmarkContentAsDismissed(dc, guildId) {
  let c0;
  _require = false;
  let closure_1 = dc;
  dependencyMap = guildId;
  let obj = require("UserSettingsProtoActionCreators");
  const result = obj.updateUserGuildSettings(guildId, (dismissedGuildContent) => {
    dismissedGuildContent = UserSettingsProtoStore.getDismissedGuildContent(guildId);
    let hasBitResult = null != dismissedGuildContent;
    if (hasBitResult) {
      const obj = Uint8ArrayUtils;
      hasBitResult = obj.hasBit(dismissedGuildContent, tmp);
    }
    if (!c0) {
      const tmp9 = Uint8ArrayUtils;
      dismissedGuildContent.dismissedGuildContent = c0 ? tmp9.addBit : tmp9.removeBit(dismissedGuildContent.dismissedGuildContent, dc);
    }
    return false;
  }, UserSettingsDelay.FREQUENT_USER_ACTION);
}
