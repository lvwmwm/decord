// Module ID: 13766
// Function ID: 13767
// Name: useGuildPowerupsNotifications
// Dependencies: [32, 19, 8594, 5163, 13767, 8597, 8598, 1071, 5148, 8587, 13769, 13770, 8517, 1258, 5135, 7842, 8593, 13771, 5136, 563, 13768, 13774, 13776, 13777, 13778, 13779, 13763, 2]
// Exports: default, maybeGetGameServerHostingGuildEligiblePopoutDCF, maybeGetLevelUnlockedPopoutDCF, useAutoDismissGuildPowerupsNotifications

// Module 13766 (useGuildPowerupsNotifications)
import dismissible_content from "dismissible_content" /* 5135 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5148 */;
import GameServerExperiment from "GameServerExperiment" /* 7842 */;
import GuildBoostingUtils from "GuildBoostingUtils" /* 8587 */;
import useGuildPowerupsBoostCountDefault from "useGuildPowerupsBoostCount" /* 8593 */;
import GuildPowerupsActionCreators from "GuildPowerupsActionCreators" /* 13763 */;
import getExpiringGuildEntitlements2 from "getExpiringGuildEntitlements" /* 13768 */;
import GuildDismissibleContentUtils from "GuildDismissibleContentUtils" /* 13769 */;
import GuildPowerupsNotification from "GuildPowerupsNotification" /* 13770 */;
import useGuildPowerupRollbackNotificationConfigDefault from "useGuildPowerupRollbackNotificationConfig" /* 13771 */;
import useGuildPowerupNewPerkMarketingVersionDefault from "useGuildPowerupNewPerkMarketingVersion" /* 13776 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GameServerStore from "GameServerStore" /* 8594 */;
import GuildStore from "GuildStore" /* 5163 */;
import GuildPowerupsNotificationStore from "GuildPowerupsNotificationStore" /* 13767 */;
import GuildPowerupsStore from "GuildPowerupsStore" /* 8597 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8598 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, constants, dependencyMap, importDefault;

let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let map1;
let unpackModuleId;
const f107744 = () => notificationStateForGuild.getNotificationStateForGuild(closure_0);
const f107745 = () => stateForGuild.getStateForGuild(closure_0);
function maybeGetPerkPurchaseablePopoutDCF(c0, arg1, available) {
  function markAsDismissed(AUTO_DISMISS) {
    const obj = GuildDismissibleContentUtils;
    const result = obj.markContentAsDismissed(dismissible_content.DismissibleGuildContent.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, closure_0, true, AUTO_DISMISS);
  }
  _require = c0;
  let closure_1 = arg1;
  dependencyMap = available;
  const guild = GuildStore.getGuild(c0);
  let premiumTier;
  if (guild != null) {
    premiumTier = guild.premiumTier;
  }
  if (premiumTier == null) {
    premiumTier = constants.NONE;
  }
  let tmp4 = _require;
  const arr = Array.from(closure_12.values());
  const flatMapResult = arr.flatMap((arr) => {
    if (arr.length > 0) {
      if (!arr.some((item) => {
        if (null != closure_1_1.unlockedPowerups[item]) {
          return true;
        } else {
          return null != tmp2 && premiumTier >= tmp2;
        }
      })) {
        const mapped = arr.map((item) => {
          let unlockedPowerups;
          if (item === closure_0(closure_2[12]).GUILD_POWERUP_GUILD_THEME_SKU_ID) {
            return null;
          } else {
            let tmp4 = null;
            if (null != closure_1_1.allPowerups[item]) {
              tmp4 = null;
              if (closure_1_2 >= closure_1_1.allPowerups[item].cost) {
                const dependencies = tmp2.dependencies;
                let tmp6 = null;
                if (dependencies.every((item) => null != unlockedPowerups.unlockedPowerups[item])) {
                  tmp6 = tmp2;
                }
                tmp4 = tmp6;
              }
            }
            return tmp4;
          }
        });
      }
      return [];
    }
  });
  const found = flatMapResult.filter(require("GlobalUtils").isNotNullish);
  if (0 !== found.length) {
    if (1 === found.length) {
      let obj;
      const tmp4Result = tmp4(13769);
      if (!tmp4Result.isContentDismissed(tmp4(5135).DismissibleGuildContent.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, c0)) {
        obj = {
          type: tmp4(13770).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE,
          powerups: found,
          markAsDismissed(AUTO_DISMISS) {
                  const obj = GuildDismissibleContentUtils;
                  const result = obj.markContentAsDismissed(dismissible_content.DismissibleGuildContent.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, closure_0, true, AUTO_DISMISS);
                }
        };
      }
      return obj;
    }
    let tmp6;
    if (found.length > 1) {
      const tmp4Result2 = tmp4(13769);
      if (!tmp4Result2.isContentDismissed(tmp4(5135).DismissibleGuildContent.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, c0)) {
        tmp6 = { type: tmp4(13770).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE, powerups: found, markAsDismissed };
        const obj2 = { type: tmp4(13770).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE, powerups: found, markAsDismissed };
      }
    }
    obj = tmp6;
  }
}
function useGuildPowerupsNotificationIndicator(arg0, arg1, lastBoostCount) {
  let closure_0;
  let closure_1;
  let closure_4;
  let stateFromStores;
  _require = arg0;
  importDefault = arg1;
  dependencyMap = lastBoostCount;
  const available = useGuildPowerupsBoostCountDefault(arg0).available;
  const tmp2 = useGuildPowerupRollbackNotificationConfigDefault(arg0, "useGuildPowerupsNotificationIndicator");
  let dismissibleContent = null;
  const useIsSingleUseGuildDismissibleContentDismissed = require("DismissibleContentUtils").useIsSingleUseGuildDismissibleContentDismissed;
  const tmp3 = _require;
  const tmp4 = require("DismissibleContentUtils");
  if (null != tmp2) {
    dismissibleContent = tmp2.dismissibleContent;
  }
  const tmp6 = null != tmp2 && !useIsSingleUseGuildDismissibleContentDismissed(dismissibleContent, arg0);
  react = tmp6;
  let items = [stateFromStores];
  const tmp3Result = tmp3(563);
  stateFromStores = tmp3Result.useStateFromStores(items, () => GameServerStore.getStateForGuild(closure_0));
  const items1 = [available, , , , , ];
  lastBoostCount = undefined;
  const tmp8 = react;
  const useMemo = react.useMemo;
  if (lastBoostCount != null) {
    lastBoostCount = lastBoostCount.lastBoostCount;
  }
  items1[1] = lastBoostCount;
  let prop;
  if (lastBoostCount != null) {
    prop = lastBoostCount.lastSeenWarningNotification;
  }
  items1[2] = prop;
  items1[3] = arg1;
  items1[4] = tmp6;
  let entitlements;
  if (stateFromStores != null) {
    entitlements = stateFromStores.entitlements;
  }
  items1[5] = entitlements;
  return useMemo(function() {
    let obj2;
    let obj5;
    if (null == closure_1) {
      return { indicator: "formatToPlainString", showUnread: true };
    } else {
      const unlockedPowerups = tmp2.unlockedPowerups;
      const _Object = Object;
      const getExpiringGuildEntitlements = getExpiringGuildEntitlements2.getExpiringGuildEntitlements;
      const items = [];
      getExpiringGuildEntitlements2;
      let entitlements;
      const _Object2 = Object;
      const arraySpreadResult = HermesBuiltin.arraySpread(items, Object.values(unlockedPowerups), 0);
      if (stateFromStores != null) {
        entitlements = stateFromStores.entitlements;
      }
      if (entitlements == null) {
        entitlements = {};
      }
      HermesBuiltin.arraySpread(items, values(entitlements), arraySpreadResult);
      const expiringGuildEntitlements = getExpiringGuildEntitlements(items);
      let prop;
      if (lastBoostCount != null) {
        prop = tmp6.lastSeenWarningNotification;
      }
      if (prop == null) {
        const _Date = Date;
        prop = Date.now();
      }
      let ends_at;
      const _Date2 = Date;
      if (expiringGuildEntitlements[expiringGuildEntitlements.length - 1] != null) {
        ends_at = tmp8.ends_at;
      }
      const self = this;
      const self2 = this;
      const _Date21 = new _Date2(ends_at);
      let num2;
      const time = _Date21.getTime();
      if (lastBoostCount != null) {
        num2 = tmp6.lastBoostCount;
      }
      if (num2 == null) {
        num2 = 0;
      }
      const diff = available - num2;
      const tmp13 = expiringGuildEntitlements.length > 0 && prop < time;
      if (!tmp13) {
        let obj3;
        const tmp16 = closure_4;
        if (!tmp16) {
          if (tmp14 !== num2) {
            if (diff > 0) {
              const obj = { indicator: obj2, showUnread: true };
              obj3 = obj;
              obj2 = { type: GuildPowerupsNotification.GuildPowerupNotificationIndicatorType.UNREAD, count: diff };
            }
          }
          obj3 = { indicator: "formatToPlainString", showUnread: true };
        }
        return obj3;
      }
      const obj4 = { indicator: obj5, showUnread: true };
      obj3 = obj4;
      obj5 = { type: GuildPowerupsNotification.GuildPowerupNotificationIndicatorType.WARNING };
    }
  }, items1);
}
function useGuildPowerupsChannelListPopout(c0, arg1) {
  let closure_3;
  let markAsDismissed;
  let stateFromStores1;
  _require = c0;
  importDefault = arg1;
  let tmp = _require;
  let tmp2 = dependencyMap;
  let obj = require("GuildPowerupsNotificationsDCF");
  let tmp3 = _slicedToArray;
  let tmp4 = _slicedToArray(obj.usePerksCoachmarkDCF(null != arg1), 2);
  const tmp5 = tmp4[1];
  dependencyMap = tmp5;
  let tmp6 = tmp4[0] === require("dismissible_content").DismissibleContent.GUILD_POWERUP_PERKS_COACHMARK;
  _slicedToArray = tmp6;
  const available = useGuildPowerupsBoostCountDefault(c0).available;
  let obj2 = require("useStateFromStores");
  const items = [stateFromStores1];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(closure_0);
    let flag;
    if (guild != null) {
      const features = guild.features;
      flag = features.has(constants.GAME_SERVERS);
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  });
  let obj3 = require("useStateFromStores");
  const items1 = [stateFromStores];
  stateFromStores1 = obj3.useStateFromStores(items1, () => GameServerStore.getLowestGameCostForGuild(closure_0));
  let tmp10 = useGuildPowerupNewPerkMarketingVersionDefault(c0, arg1);
  let closure_7 = tmp10;
  const tmp11 = require("GuildPowerupsNotificationsDCF");
  let tmp12 = null != arg1;
  const useNewPerkAvailableCoachmarkDCF = tmp11.useNewPerkAvailableCoachmarkDCF;
  if (tmp12) {
    tmp12 = !tmp6;
  }
  const tmp3Result = tmp3(useNewPerkAvailableCoachmarkDCF(tmp12, tmp10), 2);
  let tmp14 = tmp3Result[1];
  const markAsDismissed2 = tmp14;
  let tmp15 = tmp3Result[0] === tmp(5135).DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK;
  let closure_9 = tmp15;
  let tmp16 = tmp7(13777)(c0);
  let closure_10 = tmp16;
  let tmp17 = tmp7(13778)();
  let tmp19 = null != arg1;
  const useBoostToUnlockCoachmarkDCF = tmp(13774).useBoostToUnlockCoachmarkDCF;
  tmp(13774);
  if (tmp19) {
    tmp19 = !tmp6;
  }
  if (tmp19) {
    tmp19 = !tmp15;
  }
  if (tmp19) {
    tmp19 = null != tmp16;
  }
  if (tmp19) {
    tmp19 = tmp17;
  }
  const tmp3Result4 = tmp3(useBoostToUnlockCoachmarkDCF(tmp19, c0), 2);
  let tmp21 = tmp3Result4[1];
  const markAsDismissed3 = tmp21;
  const tmp22 = tmp3Result4[0] === tmp(5135).DismissibleContent.BOOST_TO_UNLOCK_COACHMARK;
  let closure_12 = tmp22;
  const tmpResult4 = tmp(7842);
  const gameServerEnabled = tmpResult4.getGameServerEnabled(c0, "useGuildPowerupsChannelListPopout");
  let tmp25 = null != arg1;
  const useNewGamesCoachmarkDC = tmp(13774).useNewGamesCoachmarkDC;
  tmp(13774);
  if (tmp25) {
    tmp25 = gameServerEnabled;
  }
  const tmp3Result5 = tmp3(useNewGamesCoachmarkDC(tmp25), 2);
  const markAsDismissed4 = tmp27;
  const tmp28 = tmp3Result5[0] === tmp(5135).DismissibleContent.GAME_SERVER_NEW_GAMES_COACHMARK;
  let closure_14 = tmp28;
  const items2 = [c0, arg1, tmp6, tmp15, tmp28, tmp22, available, stateFromStores, stateFromStores1];
  const memo = available.useMemo(() => {
    const tmp = closure_1;
    if (null != closure_1) {
      const tmp17 = closure_3;
      if (!tmp17) {
        let tmp2 = c9;
        if (!tmp2) {
          const tmp3 = closure_14;
          if (!tmp3) {
            const tmp4 = closure_12;
            if (!tmp4) {
              closure_1 = tmp;
              const ReverseOrderedTiers = GuildBoostingUtils.ReverseOrderedTiers;
              const found = ReverseOrderedTiers.find((item) => {
                let tmp2;
                if (null != closure_2_9[item]) {
                  tmp2 = unlockedPowerups.unlockedPowerups[tmp];
                }
                return null != tmp2 && tmp2.user_id !== markAsDismissed3;
              });
              let tmp9;
              if (null != found) {
                let closure_2 = tmp11;
                if (null != authStore[found]) {
                  const tmp6Result = GuildDismissibleContentUtils;
                  if (!tmp6Result.isContentDismissed(authStore[found], closure_0)) {
                    let tmp14;
                    if (null != React4[found]) {
                      tmp14 = tmp.allPowerups[tmp13];
                    }
                    if (null != tmp14) {
                      let obj = {
                        type: GuildPowerupsNotification.GuildPowerupNotificationPopoutType.LEVEL_REACHED,
                        powerup: tmp14,
                        markAsDismissed(AUTO_DISMISS) {
                                            const obj = closure_2_0(markAsDismissed[10]);
                                            const result = obj.markContentAsDismissed(closure_2, closure_0, true, AUTO_DISMISS);
                                          }
                      };
                      tmp9 = obj;
                    }
                  }
                }
              }
              if (null != tmp9) {
                return tmp9;
              } else {
                const tmp20 = maybeGetPerkPurchaseablePopoutDCF(closure_0, tmp, available);
                const tmp19 = available;
                if (null != tmp20) {
                  return tmp20;
                } else {
                  closure_0 = tmp5;
                  let tmp15;
                  const tmp21 = stateFromStores;
                  const tmp6Result3 = GameServerExperiment;
                  if (tmp6Result3.getGameServerEnabled(closure_0, "maybeGetGameServerHostingGuildEligiblePopoutDCF")) {
                    if (!tmp21) {
                      if (null != stateFromStores1) {
                        if (tmp19 >= stateFromStores1) {
                          const tmp6Result4 = GuildDismissibleContentUtils;
                          if (!tmp6Result4.isContentDismissed(dismissible_content.DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, closure_0)) {
                            tmp15 = {
                              type: GuildPowerupsNotification.GuildPowerupNotificationPopoutType.GAME_SERVER_HOSTING_GUILD_ELIGIBLE,
                              markAsDismissed(AUTO_DISMISS) {
                                                        const obj = closure_2_0(markAsDismissed[10]);
                                                        const result = obj.markContentAsDismissed(closure_2_0(markAsDismissed[14]).DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, closure_0, true, AUTO_DISMISS);
                                                      }
                            };
                            const obj2 = {
                              type: GuildPowerupsNotification.GuildPowerupNotificationPopoutType.GAME_SERVER_HOSTING_GUILD_ELIGIBLE,
                              markAsDismissed(AUTO_DISMISS) {
                                                        const obj = closure_2_0(markAsDismissed[10]);
                                                        const result = obj.markContentAsDismissed(closure_2_0(markAsDismissed[14]).DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, closure_0, true, AUTO_DISMISS);
                                                      }
                            };
                          }
                        }
                      }
                    }
                  }
                  let tmp16;
                  if (null != tmp15) {
                    tmp16 = tmp15;
                  }
                  return tmp16;
                }
              }
            }
          }
        }
      }
    }
  }, items2);
  const tmpResult6 = tmp(13774);
  const tmp3Result6 = tmp3(tmpResult6.useGuildPowerupNotificationDCF(null != memo), 2);
  const first = tmp3Result6[0];
  constants = tmp32;
  const items3 = [arg1, tmp6, tmp5, memo, first, tmp32, tmp15, tmp14, tmp10, tmp22, tmp16, tmp21, tmp28, tmp27];
  return available.useMemo(() => {
    if (null != closure_1) {
      const tmp2 = closure_3;
      if (tmp2) {
        const obj2 = { type: c0(markAsDismissed[11]).GuildPowerupNotificationPopoutType.PERKS_AVAILABLE, markAsDismissed };
        return obj2;
      } else {
        const tmp3 = closure_9;
        if (tmp3) {
          if (closure_7 === markAsDismissed4.GAME_SERVER_HOSTING) {
            const obj3 = { type: c0(markAsDismissed[11]).GuildPowerupNotificationPopoutType.GAME_SERVER_HOSTING_AVAILABLE, markAsDismissed: markAsDismissed2 };
            return obj3;
          } else {
            c0 = closure_14[tmp21];
            const _Object = Object;
            const values = Object.values(tmp.allPowerups);
            const found = values.filter((skuId) => set.has(skuId.skuId));
            if (0 !== found.length) {
              const obj4 = { powerups: found, type: c0(markAsDismissed[11]).GuildPowerupNotificationPopoutType.NEW_PERK_AVAILABLE, markAsDismissed: markAsDismissed2 };
              return obj4;
            }
          }
        } else {
          let tmp10;
          const tmp4 = closure_12;
          if (tmp4) {
            if (null != closure_10) {
              tmp10 = { type: c0(markAsDismissed[11]).GuildPowerupNotificationPopoutType.BOOST_TO_UNLOCK, powerup: tmp5, markAsDismissed: markAsDismissed3 };
              const obj5 = { type: c0(markAsDismissed[11]).GuildPowerupNotificationPopoutType.BOOST_TO_UNLOCK, powerup: tmp5, markAsDismissed: markAsDismissed3 };
            }
            return tmp10;
          }
          const tmp6 = closure_14;
          if (tmp6) {
            tmp10 = { type: c0(markAsDismissed[11]).GuildPowerupNotificationPopoutType.GAME_SERVER_NEW_GAMES, markAsDismissed: markAsDismissed4 };
            const obj6 = { type: c0(markAsDismissed[11]).GuildPowerupNotificationPopoutType.GAME_SERVER_NEW_GAMES, markAsDismissed: markAsDismissed4 };
          } else if (first === c0(markAsDismissed[14]).DismissibleContent.GUILD_POWERUP_NOTIFICATION) {
            if (null != memo) {
              const obj = {
                markAsDismissed(arg0) {
                            constants(arg0);
                            memo.markAsDismissed(arg0);
                          }
              };
              const merged = Object.assign(tmp11);
              tmp10 = obj;
            }
          }
        }
      }
    }
  }, items3);
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ BOOSTING_TIER_TO_LEVEL_SKU_ID: c9, BOOSTING_TIER_TO_LEVEL_UNLOCKED_DC: c10, GUILD_POWERUP_MIGRATION_USER_ID: unpackModuleId, GUILD_POWERUP_NEW_PERK_GROUPS: closure_12, GuildPowerupNewPerkMarketingVersion: map1, NEW_PERK_MARKETING_VERSION_TO_POWERUP_SKU_ID_SET: closure_14, POWERUPS_INCLUDED_IN_LEVEL: closure_15 } = GuildPowerupsConstants);
({ BoostedGuildTiers: closure_16, GuildFeatures: closure_17 } = Constants);
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
let result = size.fileFinishedImporting("modules/premium/powerups/hooks/useGuildPowerupsNotifications.tsx");

export default function useGuildPowerupsNotifications(arg0) {
  let closure_0;
  let indicator;
  let showUnread;
  _require = arg0;
  const items = [GuildPowerupsNotificationStore];
  const items1 = [arg0];
  const obj = require("useStateFromStores");
  const stateFromStores = obj.useStateFromStores(items, f107744, items1);
  const items2 = [GuildPowerupsStore];
  const obj2 = require("useStateFromStores");
  const stateFromStores1 = obj2.useStateFromStores(items2, f107745);
  ({ indicator, showUnread } = useGuildPowerupsNotificationIndicator(arg0, stateFromStores1, stateFromStores));
  useGuildPowerupsNotificationIndicator(arg0, stateFromStores1, stateFromStores);
  const tmp6Result = useGuildPowerupsChannelListPopout(arg0, stateFromStores1);
  if (null !== stateFromStores1) {
    return { indicator, showUnread, popout: tmp6Result };
  }
};
export function maybeGetLevelUnlockedPopoutDCF(c0, arg1) {
  let closure_2;
  _require = c0;
  let closure_1 = arg1;
  const ReverseOrderedTiers = require("GuildBoostingUtils").ReverseOrderedTiers;
  const found = ReverseOrderedTiers.find((item) => {
    let tmp2;
    if (null != closure_2_9[item]) {
      tmp2 = unlockedPowerups.unlockedPowerups[tmp];
    }
    return null != tmp2 && tmp2.user_id !== markAsDismissed3;
  });
  if (null != found) {
    dependencyMap = tmp8;
    if (null != closure_10[found]) {
      const tmpResult = require("GuildDismissibleContentUtils");
      if (!tmpResult.isContentDismissed(closure_10[found], c0)) {
        let tmp6;
        if (null != closure_9[found]) {
          tmp6 = arg1.allPowerups[tmp5];
        }
        if (null != tmp6) {
          const obj = {
            type: require("GuildPowerupsNotification").GuildPowerupNotificationPopoutType.LEVEL_REACHED,
            powerup: tmp6,
            markAsDismissed(AUTO_DISMISS) {
                      const obj = closure_2_0(markAsDismissed[10]);
                      const result = obj.markContentAsDismissed(closure_2, closure_0, true, AUTO_DISMISS);
                    }
          };
          return obj;
        }
      }
    }
  }
}
export { maybeGetPerkPurchaseablePopoutDCF };
export function maybeGetGameServerHostingGuildEligiblePopoutDCF(c0, arg1, arg2, arg3) {
  _require = c0;
  const obj = require("GameServerExperiment");
  if (obj.getGameServerEnabled(c0, "maybeGetGameServerHostingGuildEligiblePopoutDCF")) {
    const tmp3 = arg1;
    if (!tmp3) {
      if (null != arg3) {
        if (arg2 >= arg3) {
          const tmpResult = require("GuildDismissibleContentUtils");
          if (!tmpResult.isContentDismissed(require("dismissible_content").DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, c0)) {
            const obj2 = {
              type: require("GuildPowerupsNotification").GuildPowerupNotificationPopoutType.GAME_SERVER_HOSTING_GUILD_ELIGIBLE,
              markAsDismissed(AUTO_DISMISS) {
                          const obj = closure_2_0(markAsDismissed[10]);
                          const result = obj.markContentAsDismissed(closure_2_0(markAsDismissed[14]).DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, closure_0, true, AUTO_DISMISS);
                        }
            };
            return obj2;
          }
        }
      }
    }
  }
}
export { useGuildPowerupsNotificationIndicator };
export { useGuildPowerupsChannelListPopout };
export function useAutoDismissGuildPowerupsNotifications(guildId) {
  let indicator;
  let notificationStateForGuild;
  let obj4;
  let showUnread;
  let stateForGuild;
  _require = guildId;
  const tmp = _require;
  const tmp2 = obj4;
  let obj = require("useStateFromStores");
  const items = [GuildPowerupsStore];
  const stateFromStores = obj.useStateFromStores(items, () => GuildPowerupsStore.getStateForGuild(guildId));
  _require = guildId;
  const items1 = [GuildPowerupsNotificationStore];
  const items2 = [guildId];
  const obj2 = require("useStateFromStores");
  const stateFromStores1 = obj2.useStateFromStores(items1, f107744, items2);
  const items3 = [GuildPowerupsStore];
  const obj3 = require("useStateFromStores");
  const stateFromStores2 = obj3.useStateFromStores(items3, f107745);
  ({ indicator, showUnread } = useGuildPowerupsNotificationIndicator(guildId, stateFromStores2, stateFromStores1));
  useGuildPowerupsNotificationIndicator(guildId, stateFromStores2, stateFromStores1);
  let tmp12;
  const tmp9Result = useGuildPowerupsChannelListPopout(guildId, stateFromStores2);
  if (null !== stateFromStores2) {
    obj4 = { indicator, showUnread, popout: tmp9Result };
    tmp12 = obj4;
  }
  obj4 = tmp12;
  const tmpResult = tmp(tmp2[25]);
  const autoDismissGuildPowerupsNewBadge = tmpResult.useAutoDismissGuildPowerupsNewBadge(guildId);
  const items4 = [guildId];
  const effect = react.useEffect(() => {
    const obj = GuildPowerupsActionCreators;
    const result = obj.guildPowerupsAckNotification(guildId);
  }, items4);
  const items5 = [tmp12];
  const effect1 = react.useEffect(() => {
    let type;
    if (obj4 != null) {
      const popout = tmp.popout;
      if (popout != null) {
        type = popout.type;
      }
    }
    if (type !== GuildPowerupsNotification.GuildPowerupNotificationPopoutType.BOOST_TO_UNLOCK) {
      if (obj4 != null) {
        const popout2 = tmp.popout;
        if (popout2 != null) {
          popout2.markAsDismissed(ContentDismissActionType.AUTO_DISMISS);
        }
      }
    }
  }, items5);
  const items6 = [guildId, stateFromStores];
  const effect2 = react.useEffect(() => {
    let unlockedPowerups;
    if (null != stateFromStores) {
      const ReverseOrderedTiers = GuildBoostingUtils.ReverseOrderedTiers;
      const item = ReverseOrderedTiers.forEach((item) => {
        if (null != closure_2_9[item]) {
          if (null != unlockedPowerups.unlockedPowerups[closure_2_9[item]]) {
            if (null != closure_2_10[item]) {
              const obj = closure_0(obj4[10]);
              const result = obj.markContentAsDismissed(tmp4, closure_1_0, false, constants.AUTO_DISMISS);
            }
          }
        }
      });
    }
  }, items6);
}
