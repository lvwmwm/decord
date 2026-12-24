// Module ID: 13939
// Function ID: 13940
// Name: useGuildPowerupsNotifications
// Dependencies: [32, 19, 8696, 5262, 13940, 8699, 8700, 1071, 5245, 8689, 13942, 13943, 8619, 1258, 5234, 8695, 13944, 5235, 563, 13941, 13947, 13949, 13950, 13951, 13952, 13936, 2]
// Exports: default, maybeGetLevelUnlockedPopoutDCF, useAutoDismissGuildPowerupsNotifications

// Module 13939 (useGuildPowerupsNotifications)
import Constants from "Constants" /* 1071 */;
import dismissible_content from "dismissible_content" /* 5234 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5245 */;
import GuildBoostingUtils from "GuildBoostingUtils" /* 8689 */;
import useGuildPowerupsBoostCountDefault from "useGuildPowerupsBoostCount" /* 8695 */;
import GuildPowerupsActionCreators from "GuildPowerupsActionCreators" /* 13936 */;
import getExpiringGuildEntitlements2 from "getExpiringGuildEntitlements" /* 13941 */;
import GuildDismissibleContentUtils from "GuildDismissibleContentUtils" /* 13942 */;
import GuildPowerupsNotification from "GuildPowerupsNotification" /* 13943 */;
import useGuildPowerupRollbackNotificationConfigDefault from "useGuildPowerupRollbackNotificationConfig" /* 13944 */;
import useGuildPowerupNewPerkMarketingVersionDefault from "useGuildPowerupNewPerkMarketingVersion" /* 13949 */;
import useBoostToUnlockFeaturedPowerupDefault from "useBoostToUnlockFeaturedPowerup" /* 13950 */;
import useCanPurchaseBoostsDefault from "useCanPurchaseBoosts" /* 13951 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GameServerStore from "GameServerStore" /* 8696 */;
import GuildStore from "GuildStore" /* 5262 */;
import GuildPowerupsNotificationStore from "GuildPowerupsNotificationStore" /* 13940 */;
import GuildPowerupsStore from "GuildPowerupsStore" /* 8699 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8700 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault;

let c10;
let c9;
let closure_12;
let closure_14;
let map1;
let unpackModuleId;
const f108934 = () => notificationStateForGuild.getNotificationStateForGuild(closure_0);
const f108935 = () => stateForGuild.getStateForGuild(closure_0);
function maybeGetPerkPurchaseablePopoutDCF(arg0, arg1, available) {
  let closure_0;
  function markAsDismissed(AUTO_DISMISS) {
    const obj = GuildDismissibleContentUtils;
    const result = obj.markContentAsDismissed(dismissible_content.DismissibleGuildContent.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, closure_0, true, AUTO_DISMISS);
  }
  _require = arg0;
  let closure_1 = arg1;
  dependencyMap = available;
  const guild = GuildStore.getGuild(arg0);
  let premiumTier;
  if (guild != null) {
    premiumTier = guild.premiumTier;
  }
  if (premiumTier == null) {
    premiumTier = BoostedGuildTiers.NONE;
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
      const tmp4Result = tmp4(13942);
      if (!tmp4Result.isContentDismissed(tmp4(5234).DismissibleGuildContent.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, arg0)) {
        obj = {
          type: tmp4(13943).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE,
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
      const tmp4Result2 = tmp4(13942);
      if (!tmp4Result2.isContentDismissed(tmp4(5234).DismissibleGuildContent.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, arg0)) {
        tmp6 = { type: tmp4(13943).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE, powerups: found, markAsDismissed };
        const obj2 = { type: tmp4(13943).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE, powerups: found, markAsDismissed };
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
      return { indicator: "formatToPlainString", showUnread: null };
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
          obj3 = { indicator: "formatToPlainString", showUnread: null };
        }
        return obj3;
      }
      const obj4 = { indicator: obj5, showUnread: true };
      obj3 = obj4;
      obj5 = { type: GuildPowerupsNotification.GuildPowerupNotificationIndicatorType.WARNING };
    }
  }, items1);
}
function useGuildPowerupsChannelListPopout(id, arg1) {
  let closure_3;
  let markAsDismissed;
  _require = id;
  importDefault = arg1;
  let tmp = _require;
  let tmp2 = dependencyMap;
  let obj = require("GuildPowerupsNotificationsDCF");
  let tmp3 = _slicedToArray;
  let tmp4 = _slicedToArray(obj.usePerksCoachmarkDCF(null != arg1), 2);
  const tmp5 = tmp4[1];
  dependencyMap = tmp5;
  const tmp6 = tmp4[0] === require("dismissible_content").DismissibleContent.GUILD_POWERUP_PERKS_COACHMARK;
  _slicedToArray = tmp6;
  const available = useGuildPowerupsBoostCountDefault(id).available;
  let tmp8 = useGuildPowerupNewPerkMarketingVersionDefault(id, arg1);
  let closure_5 = tmp8;
  let tmp9 = require("GuildPowerupsNotificationsDCF");
  let tmp10 = null != arg1;
  const useNewPerkAvailableCoachmarkDCF = tmp9.useNewPerkAvailableCoachmarkDCF;
  if (tmp10) {
    tmp10 = !tmp6;
  }
  const tmp3Result = tmp3(useNewPerkAvailableCoachmarkDCF(tmp10, tmp8), 2);
  const tmp12 = tmp3Result[1];
  const markAsDismissed2 = tmp12;
  let tmp13 = tmp3Result[0] === tmp(5234).DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK;
  let closure_7 = tmp13;
  const tmp14 = useBoostToUnlockFeaturedPowerupDefault(id);
  let closure_8 = tmp14;
  let tmp17 = null != arg1;
  const tmp15 = useCanPurchaseBoostsDefault();
  const useBoostToUnlockCoachmarkDCF = tmp(13947).useBoostToUnlockCoachmarkDCF;
  tmp(13947);
  if (tmp17) {
    tmp17 = !tmp6;
  }
  if (tmp17) {
    tmp17 = !tmp13;
  }
  if (tmp17) {
    tmp17 = null != tmp14;
  }
  if (tmp17) {
    tmp17 = tmp15;
  }
  const tmp3Result3 = tmp3(useBoostToUnlockCoachmarkDCF(tmp17, id), 2);
  const markAsDismissed3 = tmp19;
  const tmp20 = tmp3Result3[0] === tmp(5234).DismissibleContent.BOOST_TO_UNLOCK_COACHMARK;
  let closure_10 = tmp20;
  const items = [id, arg1, tmp6, tmp13, tmp20, available];
  const memo = available.useMemo(() => {
    const tmp = closure_1;
    if (null != closure_1) {
      const tmp18 = closure_3;
      if (!tmp18) {
        let tmp2 = closure_7;
        if (!tmp2) {
          const tmp3 = c10;
          if (!tmp3) {
            const tmp4 = id;
            closure_1 = tmp;
            const ReverseOrderedTiers = GuildBoostingUtils.ReverseOrderedTiers;
            const found = ReverseOrderedTiers.find((item) => {
              let tmp2;
              if (null != markAsDismissed3[item]) {
                tmp2 = unlockedPowerups.unlockedPowerups[tmp];
              }
              return null != tmp2 && tmp2.user_id !== memo;
            });
            let tmp8;
            if (null != found) {
              let closure_2 = tmp10;
              if (null != authStore[found]) {
                const tmp5Result = GuildDismissibleContentUtils;
                if (!tmp5Result.isContentDismissed(authStore[found], tmp4)) {
                  let tmp13;
                  if (null != React4[found]) {
                    tmp13 = tmp.allPowerups[tmp12];
                  }
                  if (null != tmp13) {
                    let obj = {
                      type: tmp5(13943).GuildPowerupNotificationPopoutType.LEVEL_REACHED,
                      powerup: tmp13,
                      markAsDismissed(AUTO_DISMISS) {
                                        const obj = id(markAsDismissed[10]);
                                        const result = obj.markContentAsDismissed(closure_2, closure_0, true, AUTO_DISMISS);
                                      }
                    };
                    tmp8 = obj;
                  }
                }
              }
            }
            if (null != tmp8) {
              return tmp8;
            } else {
              const tmp16 = maybeGetPerkPurchaseablePopoutDCF(tmp4, tmp, available);
              let tmp17;
              if (null != tmp16) {
                tmp17 = tmp16;
              }
              return tmp17;
            }
          }
        }
      }
    }
  }, items);
  const tmpResult2 = tmp(13947);
  const tmp3Result4 = tmp3(tmpResult2.useGuildPowerupNotificationDCF(null != memo), 2);
  const first = tmp3Result4[0];
  let closure_13 = tmp24;
  const items1 = [arg1, tmp6, tmp5, memo, first, tmp24, tmp13, tmp12, tmp8, tmp20, tmp14, tmp19];
  return available.useMemo(() => {
    if (null != closure_1) {
      const tmp2 = closure_3;
      if (tmp2) {
        const obj2 = { type: id(markAsDismissed[11]).GuildPowerupNotificationPopoutType.PERKS_AVAILABLE, markAsDismissed };
        return obj2;
      } else {
        const tmp3 = closure_7;
        if (tmp3) {
          id = closure_13[closure_5];
          const _Object = Object;
          const values = Object.values(tmp.allPowerups);
          const found = values.filter((skuId) => set.has(skuId.skuId));
          if (0 !== found.length) {
            const obj3 = { powerups: found, type: id(markAsDismissed[11]).GuildPowerupNotificationPopoutType.NEW_PERK_AVAILABLE, markAsDismissed: markAsDismissed2 };
            return obj3;
          }
        } else {
          let tmp9;
          const tmp4 = closure_10;
          if (tmp4) {
            if (null != closure_8) {
              tmp9 = { type: id(markAsDismissed[11]).GuildPowerupNotificationPopoutType.BOOST_TO_UNLOCK, powerup: tmp5, markAsDismissed: markAsDismissed3 };
              const obj4 = { type: id(markAsDismissed[11]).GuildPowerupNotificationPopoutType.BOOST_TO_UNLOCK, powerup: tmp5, markAsDismissed: markAsDismissed3 };
            }
            return tmp9;
          }
          if (first === id(markAsDismissed[14]).DismissibleContent.GUILD_POWERUP_NOTIFICATION) {
            if (null != memo) {
              const obj = {
                markAsDismissed(arg0) {
                            closure_1_13(arg0);
                            memo.markAsDismissed(arg0);
                          }
              };
              const merged = Object.assign(tmp10);
              tmp9 = obj;
            }
          }
        }
      }
    }
  }, items1);
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ BOOSTING_TIER_TO_LEVEL_SKU_ID: c9, BOOSTING_TIER_TO_LEVEL_UNLOCKED_DC: c10, GUILD_POWERUP_MIGRATION_USER_ID: unpackModuleId, GUILD_POWERUP_NEW_PERK_GROUPS: closure_12, NEW_PERK_MARKETING_VERSION_TO_POWERUP_SKU_ID_SET: map1, POWERUPS_INCLUDED_IN_LEVEL: closure_14 } = GuildPowerupsConstants);
const BoostedGuildTiers = Constants.BoostedGuildTiers;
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
  const stateFromStores = obj.useStateFromStores(items, f108934, items1);
  const items2 = [GuildPowerupsStore];
  const obj2 = require("useStateFromStores");
  const stateFromStores1 = obj2.useStateFromStores(items2, f108935);
  ({ indicator, showUnread } = useGuildPowerupsNotificationIndicator(arg0, stateFromStores1, stateFromStores));
  useGuildPowerupsNotificationIndicator(arg0, stateFromStores1, stateFromStores);
  const tmp6Result = useGuildPowerupsChannelListPopout(arg0, stateFromStores1);
  if (null !== stateFromStores1) {
    return { indicator, showUnread, popout: tmp6Result };
  }
};
export function maybeGetLevelUnlockedPopoutDCF(arg0, arg1) {
  let closure_0;
  let closure_2;
  _require = arg0;
  let closure_1 = arg1;
  const ReverseOrderedTiers = require("GuildBoostingUtils").ReverseOrderedTiers;
  const found = ReverseOrderedTiers.find((item) => {
    let tmp2;
    if (null != markAsDismissed3[item]) {
      tmp2 = unlockedPowerups.unlockedPowerups[tmp];
    }
    return null != tmp2 && tmp2.user_id !== memo;
  });
  if (null != found) {
    dependencyMap = tmp8;
    if (null != closure_10[found]) {
      const tmpResult = require("GuildDismissibleContentUtils");
      if (!tmpResult.isContentDismissed(closure_10[found], arg0)) {
        let tmp6;
        if (null != closure_9[found]) {
          tmp6 = arg1.allPowerups[tmp5];
        }
        if (null != tmp6) {
          const obj = {
            type: require("GuildPowerupsNotification").GuildPowerupNotificationPopoutType.LEVEL_REACHED,
            powerup: tmp6,
            markAsDismissed(AUTO_DISMISS) {
                      const obj = id(markAsDismissed[10]);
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
export { useGuildPowerupsNotificationIndicator };
export { useGuildPowerupsChannelListPopout };
export function useAutoDismissGuildPowerupsNotifications(guildId) {
  let constants;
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
  const stateFromStores1 = obj2.useStateFromStores(items1, f108934, items2);
  const items3 = [GuildPowerupsStore];
  const obj3 = require("useStateFromStores");
  const stateFromStores2 = obj3.useStateFromStores(items3, f108935);
  ({ indicator, showUnread } = useGuildPowerupsNotificationIndicator(guildId, stateFromStores2, stateFromStores1));
  useGuildPowerupsNotificationIndicator(guildId, stateFromStores2, stateFromStores1);
  let tmp12;
  const tmp9Result = useGuildPowerupsChannelListPopout(guildId, stateFromStores2);
  if (null !== stateFromStores2) {
    obj4 = { indicator, showUnread, popout: tmp9Result };
    tmp12 = obj4;
  }
  obj4 = tmp12;
  const tmpResult = tmp(tmp2[24]);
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
