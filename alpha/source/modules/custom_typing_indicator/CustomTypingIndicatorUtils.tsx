// Module ID: 13461
// Function ID: 13462
// Name: CustomTypingIndicatorUtils
// Dependencies: [5928, 6283, 5349, 8901, 5250, 6262, 1392, 1071, 1395, 1405, 4501, 5344, 5348, 1414, 1114, 1083, 5335, 504, 2]
// Exports: getCustomTypingIndicatorAnimationLabel, getCustomTypingIndicatorSuggestionMessage, getCustomTypingIndicatorSuggestionPresets, getCustomTypingIndicatorSuggestionWithNameMessage, getRandomCustomTypingIndicatorAnimation, getRandomCustomTypingIndicatorSuggestion, getSurpriseMeEmojiPool, getViewableCustomTypingIndicatorConfig, pickRandomCustomTypingIndicatorEmojis, useCurrentCustomTypingIndicatorConfig, useIsPreviewingOwnTypingIndicator

// Module 13461 (CustomTypingIndicatorUtils)
import get_initialized from "get initialized" /* 504 */;
import Constants from "Constants" /* 1071 */;
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import intl5 from "intl" /* 1114 */;
import EmojiConstants from "EmojiConstants" /* 1395 */;
import user2 from "user" /* 1405 */;
import CustomTypingIndicatorTypes from "CustomTypingIndicatorTypes" /* 1414 */;
import _modDef4501 from "module_4501" /* 4501 */;
import PermissionUtilsAll from "PermissionUtils" /* 5335 */;
import UnicodeEmojisDefault from "UnicodeEmojis" /* 5344 */;
import DevSettingsStore from "DevSettingsStore" /* 5928 */;
import EmojiStore from "EmojiStore" /* 6283 */;
import EmojiPackStore from "EmojiPackStore" /* 5349 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8901 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import SortedGuildStore from "SortedGuildStore" /* 6262 */;
import UserStore from "UserStore" /* 1392 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, set, usableGuildEmoji;

const Permissions = Constants.Permissions;
const EmojiIntention = EmojiConstants.EmojiIntention;
let obj = {};
obj[user2.TypingSuggestion.UNSPECIFIED] = _modDef4501["6Cdy4a"];
obj[user2.TypingSuggestion.YAPPING] = _modDef4501.E5VRaj;
obj[user2.TypingSuggestion.VENTING] = _modDef4501.xmxdPC;
obj[user2.TypingSuggestion.OVERSHARING] = _modDef4501["qGaH/9"];
obj[user2.TypingSuggestion.BARKING] = _modDef4501.M282uk;
obj[user2.TypingSuggestion.BABBLING] = _modDef4501.myNZDT;
obj[user2.TypingSuggestion.DAYDREAMING] = _modDef4501.F7RLTP;
obj[user2.TypingSuggestion.MEOWING] = _modDef4501.EfxyQI;
obj[user2.TypingSuggestion.PURRING] = _modDef4501.PXYYXj;
obj[user2.TypingSuggestion.CHIRPING] = _modDef4501.mnCAqf;
obj[user2.TypingSuggestion.KEYSMASHING] = _modDef4501["123+VB"];
obj[user2.TypingSuggestion.THINKING] = _modDef4501["/wXIQV"];
obj[user2.TypingSuggestion.SQUEAKING] = _modDef4501.khnYc8;
let obj2 = {};
obj2[user2.TypingSuggestion.UNSPECIFIED] = _modDef4501.kh4K4F;
obj2[user2.TypingSuggestion.YAPPING] = _modDef4501.m9AeqG;
obj2[user2.TypingSuggestion.VENTING] = _modDef4501["SZ0/Qu"];
obj2[user2.TypingSuggestion.OVERSHARING] = _modDef4501.N8cWE8;
obj2[user2.TypingSuggestion.BARKING] = _modDef4501.L5aWEN;
obj2[user2.TypingSuggestion.BABBLING] = _modDef4501.AoBaEw;
obj2[user2.TypingSuggestion.DAYDREAMING] = _modDef4501["3hOLod"];
obj2[user2.TypingSuggestion.MEOWING] = _modDef4501["0Z9/o9"];
obj2[user2.TypingSuggestion.PURRING] = _modDef4501.oK1MLW;
obj2[user2.TypingSuggestion.CHIRPING] = _modDef4501.JPVvqj;
obj2[user2.TypingSuggestion.KEYSMASHING] = _modDef4501.JfieQ4;
obj2[user2.TypingSuggestion.THINKING] = _modDef4501.kz3mf0;
obj2[user2.TypingSuggestion.SQUEAKING] = _modDef4501.HyvucT;
let items = [user2.TypingSuggestion.UNSPECIFIED, user2.TypingSuggestion.YAPPING, user2.TypingSuggestion.VENTING, user2.TypingSuggestion.OVERSHARING, user2.TypingSuggestion.BARKING, user2.TypingSuggestion.BABBLING, user2.TypingSuggestion.DAYDREAMING, user2.TypingSuggestion.MEOWING];
let items1 = [user2.TypingSuggestion.PURRING, user2.TypingSuggestion.CHIRPING, user2.TypingSuggestion.KEYSMASHING, user2.TypingSuggestion.THINKING, user2.TypingSuggestion.SQUEAKING];
const items2 = [...items1];
const items3 = [user2.TypingIndicatorAnimation.PULSE, user2.TypingIndicatorAnimation.RING, user2.TypingIndicatorAnimation.WAVE];
let size = size_mod;
const result = size.fileFinishedImporting("modules/custom_typing_indicator/CustomTypingIndicatorUtils.tsx");

export const NEW_TYPING_SUGGESTION_PRESETS = items1;
export function getSurpriseMeEmojiPool() {
  obj = UnicodeEmojisDefault;
  const categories = obj.getCategories();
  items = [
    ...categories.flatMap((item) => {
      obj = UnicodeEmojisDefault;
      const byCategory = obj.getByCategory(item);
      let mapped;
      if (byCategory != null) {
        mapped = byCategory.map((name) => ({ name: name.surrogates }));
      }
      if (mapped == null) {
        mapped = [];
      }
      return mapped;
    })
  ];
  const flattenedGuildIds = SortedGuildStore.getFlattenedGuildIds();
  HermesBuiltin.arraySpread(items, flattenedGuildIds.flatMap((item) => {
    let constants;
    usableGuildEmoji = usableGuildEmoji.getUsableGuildEmoji(item);
    const found = usableGuildEmoji.filter((emoji) => {
      obj2 = { emoji, channel: null, guildId: "t", intention: constants.TYPING_INDICATOR, bypassPremiumEmojiEntitlement: null };
      obj = closure_1_1(closure_1_3[12]);
      return null == obj.getEmojiUnavailableReason(obj2);
    });
    return found.map((id) => ({ id: id.id, name: id.name, animated: id.animated }));
  }), tmp2);
  return items;
}
export function pickRandomCustomTypingIndicatorEmojis(current) {
  let closure_0 = current;
  const bound = Math.min(CustomTypingIndicatorTypes.CUSTOM_TYPING_INDICATOR_EMOJI_COUNT, current.length);
  set = new Set();
  if (set.size < bound) {
    do {
      let _Math = Math;
      let _Math2 = Math;
      let addResult = set.add(Math.floor(Math.random() * current.length));
      size = set.size;
    } while (size < bound);
  }
  items = [...set];
  return items.map((item) => closure_0[item]);
}
export function getRandomCustomTypingIndicatorAnimation() {
  return items3[Math.floor(Math, Math.random(Math) * items3.length)];
}
export function getCustomTypingIndicatorAnimationLabel(first3) {
  if (user2.TypingIndicatorAnimation.PULSE === first3) {
    const intl4 = tmp(1114).intl;
    return intl4.string(_modDef4501["gyL/ce"]);
  } else if (user2.TypingIndicatorAnimation.RING === first3) {
    const intl3 = tmp(1114).intl;
    return intl3.string(_modDef4501.EgekTm);
  } else if (user2.TypingIndicatorAnimation.WAVE === first3) {
    const intl2 = tmp(1114).intl;
    return intl2.string(_modDef4501["8t5EiI"]);
  } else if (user2.TypingIndicatorAnimation.UNSPECIFIED === first3) {
    const intl = tmp(1114).intl;
    return intl.string(intl5.t.PoWNfe);
  }
}
export function getCustomTypingIndicatorSuggestionPresets(enabled) {
  return enabled ? items2 : items;
}
export function getCustomTypingIndicatorSuggestionMessage(KEYSMASHING) {
  let tmp2 = obj[KEYSMASHING];
  if (tmp2 == null) {
    tmp2 = tmp[user2.TypingSuggestion.UNSPECIFIED];
  }
  return tmp2;
}
export function getCustomTypingIndicatorSuggestionWithNameMessage(suggestion) {
  let tmp2 = obj2[suggestion];
  if (tmp2 == null) {
    tmp2 = tmp[user2.TypingSuggestion.UNSPECIFIED];
  }
  return tmp2;
}
export function getRandomCustomTypingIndicatorSuggestion(enabled) {
  const arr = enabled ? items2 : items;
  return arr[Math.floor(Math, Math.random(Math) * arr.length)];
}
export function getViewableCustomTypingIndicatorConfig(customTypingIndicatorConfig, channel, user, guildEmojis) {
  let closure_0 = guildEmojis;
  if (null != channel.getGuildId()) {
    if (0 !== customTypingIndicatorConfig.emojis.length) {
      const emojis = customTypingIndicatorConfig.emojis;
      if (emojis.some((id) => {
        let tmp = null != id.id;
        if (tmp) {
          let tmp3;
          if (guildEmojis != null) {
            tmp3 = tmp2[id.id];
          }
          tmp = null == tmp3;
        }
        if (tmp) {
          tmp = null == EmojiPackStore.getPackForEmoji(id.id);
        }
        return tmp;
      })) {
        channel = null;
        if (channel.isThread()) {
          channel = null;
          if (null != channel.parent_id) {
            const tmp2 = ChannelStore;
            channel = ChannelStore.getChannel(channel.parent_id);
          }
        }
        let tmp3 = user;
        const has = BigFlagUtilsAll.has;
        BigFlagUtilsAll;
        obj = { user, context: channel };
        const computePermissions = PermissionUtilsAll.computePermissions;
        PermissionUtilsAll;
        let tmp9 = customTypingIndicatorConfig;
        if (!has(computePermissions(obj), Permissions.USE_EXTERNAL_EMOJIS)) {
          obj2 = { emojis: [] };
          const merged = Object.assign(customTypingIndicatorConfig);
          tmp9 = obj2;
        }
        return tmp9;
      } else {
        return customTypingIndicatorConfig;
      }
    }
  }
  return customTypingIndicatorConfig;
}
export function useCurrentCustomTypingIndicatorConfig(arg0) {
  let closure_0;
  _require = arg0;
  obj = require("get initialized");
  items = [UserProfileSettingsStore, UserStore];
  const items1 = [arg0];
  return obj.useStateFromStores(items, () => {
    if (closure_0) {
      let EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG2 = obj.getTryItOutChanges().tryItOutCustomTypingIndicatorStyle;
      if (EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG2 == null) {
        EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG2 = CustomTypingIndicatorTypes.EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG;
      }
      return EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG2;
    } else {
      let typingIndicatorStyle;
      let EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG = obj.getPendingChanges().pendingCustomTypingIndicatorStyle;
      if (undefined !== EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG) {
        if (EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG == null) {
          EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG = CustomTypingIndicatorTypes.EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG;
        }
        typingIndicatorStyle = EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG;
      } else {
        const currentUser = UserStore.getCurrentUser();
        typingIndicatorStyle = undefined;
        if (currentUser != null) {
          typingIndicatorStyle = currentUser.typingIndicatorStyle;
        }
        if (typingIndicatorStyle == null) {
          typingIndicatorStyle = CustomTypingIndicatorTypes.EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG;
        }
      }
      return typingIndicatorStyle;
    }
  }, items1);
}
export function useIsPreviewingOwnTypingIndicator() {
  items = [DevSettingsStore];
  obj = get_initialized;
  return obj.useStateFromStores(items, () => DevSettingsStore.get("preview_own_typing_indicator"));
}
