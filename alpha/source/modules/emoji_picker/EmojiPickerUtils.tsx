// Module ID: 11433
// Function ID: 11434
// Name: EmojiPickerUtils
// Dependencies: [19, 6185, 5163, 6164, 1391, 6188, 1071, 1394, 1230, 1393, 1272, 11434, 5687, 11428, 11425, 11429, 11430, 504, 2116, 5249, 1114, 5245, 1259, 12, 1088, 5132, 2]
// Exports: getAriaIdForEmojiCategory, getEmojiSubCategory, getSearchPlaceholder, getStringForEmojiCategory, getUnicodeEmojiCategories, initializeSearch, trackEmojiFavorited, trackEmojiFocus, trackEmojiSearchEmpty, trackEmojiSearchResultsViewed, trackEmojiSearchSelect, trackEmojiSearchStart, trackEmojiSelect, trackPremiumSettingsPaneOpened, useEmojiCategories, useEmojiInPriorityOrder, useEmojiSearchResults, useFavoriteEmojis, useFrequentlyUsedEmojis, useFrequentlyUsedReactionEmojis, useIsFavoriteEmoji

// Module 11433 (EmojiPickerUtils)
import DurationsDefault from "Durations" /* 1088 */;
import intl13 from "intl" /* 1114 */;
import ExpressionPickerConstants from "ExpressionPickerConstants" /* 1230 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import v1 from "v1" /* 1272 */;
import PremiumConstants from "PremiumConstants" /* 1393 */;
import UnicodeEmojisDefault from "UnicodeEmojis" /* 5245 */;
import EmojiUtilsDefault from "EmojiUtils" /* 5249 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5687 */;
import ExpressionPickerSession from "ExpressionPickerSession" /* 11428 */;
import ExpressionPickerGridStores from "ExpressionPickerGridStores" /* 11434 */;
import react from "react" /* 19 */;
import EmojiStore from "EmojiStore" /* 6185 */;
import GuildStore from "GuildStore" /* 5163 */;
import SortedGuildStore from "SortedGuildStore" /* 6164 */;
import UserStore from "UserStore" /* 1391 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6188 */;
import Constants from "Constants" /* 1071 */;
import EmojiConstants from "EmojiConstants" /* 1394 */;
import module_12 from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault, results, set;

let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let map1;
let metroImportAll;
let unpackModuleId;
({ EmojiCategories: metroImportAll, EmojiCategoryTypes: c9, EmojiSubCategory: c10 } = EmojiPickerConstants);
({ AnalyticEvents: unpackModuleId, AnalyticsPages: closure_12, AnalyticsSections: map1, AutoCompleteResultTypes: closure_14, SearchTypes: closure_15 } = Constants);
({ isExternalEmojiAllowedForIntention: closure_16, EmojiDisabledReasons: closure_17, EmojiIntention: closure_18 } = EmojiConstants);
const ExpressionPickerViewType = ExpressionPickerConstants.ExpressionPickerViewType;
const PremiumUpsellTypes = PremiumConstants.PremiumUpsellTypes;
const re21 = /-/g;
const throttleResult = module_12.throttle((emojiSuggestions) => {
  emojiSuggestions = emojiSuggestions.emojiSuggestions;
  const analyticsLocation = emojiSuggestions.analyticsLocation;
  const obj = { suggestion_type: constants6.EMOJI, suggestion_quantity: emojiSuggestions.results.length, custom_quantity: results.filter((emoji) => null != emoji.emoji.id).length, load_id: emojiSuggestions.loadId, location: analyticsLocation };
  results = emojiSuggestions.results;
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const AUTO_SUGGEST_DISPLAYED = unpackModuleId.AUTO_SUGGEST_DISPLAYED;
  AppAnalyticsUtilsDefault;
  trackWithMetadata(AUTO_SUGGEST_DISPLAYED, obj);
}, DurationsDefault.Millis.HALF_SECOND, { leading: false, trailing: true });
let result = size.fileFinishedImporting("modules/emoji_picker/EmojiPickerUtils.tsx");

export function initializeSearch(intention) {
  let EMOJI;
  intention = intention.intention;
  const _location = intention.location;
  const obj = v1;
  const str = obj.v4();
  const replaced = str.replace(re21, "");
  const EmojiPickerStore = ExpressionPickerGridStores.EmojiPickerStore;
  EmojiPickerStore.setAnalyticsId(replaced);
  const obj2 = { search_type: EMOJI, load_id: replaced, location: _location };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_OPENED = unpackModuleId.SEARCH_OPENED;
  AppAnalyticsUtilsDefault;
  const obj3 = ExpressionPickerSession;
  const merged = Object.assign(obj3.getSearchSessionPayload());
  if (constants8.REACTION === intention) {
    EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp5.AUTO_SUGGESTION === intention) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  trackWithMetadata(SEARCH_OPENED, obj2);
}
export function useEmojiCategories(CHAT, channel, arg2) {
  let newlyAddedEmojis;
  let topEmojis;
  _require = CHAT;
  importDefault = channel;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let guildId = obj.guildId;
  if (guildId === undefined) {
    const tmp2 = null;
    let guildId1;
    if (channel != null) {
      guildId1 = channel.getGuildId();
    }
    guildId = guildId1;
  }
  let flag = obj.bypassPremiumEmojiEntitlement;
  if (flag === undefined) {
    flag = false;
  }
  const suggestedEmojis = obj.suggestedEmojis;
  let obj2 = require("TopEmojisUtils");
  const result = obj2.maybeFetchTopEmojisByGuild(guildId);
  let tmp5 = closure_16(CHAT);
  let closure_5 = tmp5;
  const effect = flag.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  let obj3 = require("get initialized");
  let items = [suggestedEmojis];
  const stateFromStoresArray = obj3.useStateFromStoresArray(items, () => {
    const disambiguatedEmojiContext = suggestedEmojis.getDisambiguatedEmojiContext(guildId);
    return disambiguatedEmojiContext.getFrequentlyUsedEmojisWithoutFetchingLatest();
  });
  const effect1 = flag.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  let obj4 = require("get initialized");
  let items1 = [suggestedEmojis];
  const stateFromStoresArray1 = obj4.useStateFromStoresArray(items1, () => {
    const disambiguatedEmojiContext = suggestedEmojis.getDisambiguatedEmojiContext(guildId);
    return disambiguatedEmojiContext.getFrequentlyUsedReactionEmojisWithoutFetchingLatest();
  });
  const effect2 = flag.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  let obj5 = require("get initialized");
  const items2 = [suggestedEmojis];
  const stateFromStoresArray2 = obj5.useStateFromStoresArray(items2, () => suggestedEmojis.getDisambiguatedEmojiContext(guildId).favoriteEmojisWithoutFetchingLatest);
  let tmp12 = require("useTopAndNewlyAddedEmojis")(guildId, CHAT);
  ({ topEmojis, newlyAddedEmojis } = tmp12);
  const allEmojis = require("useEmojiHotrail")({ topEmojis, newlyAddedEmojis }).allEmojis;
  let obj6 = require("get initialized");
  const items3 = [suggestedEmojis];
  const items4 = [guildId];
  const stateFromStores = obj6.useStateFromStores(items3, () => EmojiStore.getDisambiguatedEmojiContext(guildId), items4);
  let obj7 = require("get initialized");
  const items5 = [closure_5];
  const stateFromStores1 = obj7.useStateFromStores(items5, () => {
    const guild = GuildStore.getGuild(guildId);
    let name;
    if (guild != null) {
      name = guild.name;
    }
    return name;
  });
  let obj8 = require("get initialized");
  const items6 = [stateFromStoresArray1];
  const stateFromStores2 = obj8.useStateFromStores(items6, () => stateFromStoresArray1.getCurrentUser());
  let obj9 = require("PremiumTypeUtils");
  const isPremiumResult = obj9.isPremium(stateFromStores2);
  let c12 = isPremiumResult;
  const items7 = [stateFromStores, channel, guildId, CHAT, isPremiumResult, allEmojis, stateFromStores1, stateFromStoresArray1, stateFromStoresArray, stateFromStoresArray2, tmp5, flag];
  const memo = flag.useMemo(() => {
    let bypassPremiumEmojiEntitlement;
    function addCustomEmojiCategory(flattenedGuildIds, GUILD) {
      let emojisDisabled;
      let emojisPremiumLockedCount;
      let tmp10;
      const iter = flattenedGuildIds[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let guild;
        let tmp4 = constants;
        if (GUILD === constants.GUILD) {
          guild = GuildStore.getGuild(tmp2);
        }
        if (null != guild) {
          let value = intention.get(guild.id);
          let arr = value;
          if (null != value) {
            if (0 !== arr.length) {
              let tmp32 = getEmojiUnavailableReasons(arr);
              ({ emojisDisabled, emojisPremiumLockedCount } = tmp32);
              if (0 !== tmp32.emojisUnfiltered.length) {
                let hiddenEmojiIds = EmojiStore.getHiddenEmojiIds(guild.id);
                let tmp16 = null;
                if (GUILD === tmp4.GUILD) {
                  let obj = { type: tmp4.GUILD, guild, isNitroLocked: tmp10, emojis: arr, emojisDisabled, emojisHidden: hiddenEmojiIds };
                  tmp10 = !c12 && tmp33;
                  if (tmp10) {
                    tmp10 = emojisPremiumLockedCount === arr.length;
                  }
                  tmp16 = obj;
                }
                if (null != tmp16) {
                  if (guild.id === guildId) {
                    let arr3 = channel.unshift(tmp16);
                  } else {
                    let arr4 = channel.push(tmp16);
                  }
                }
              }
            }
          }
        }
        continue;
      }
    }
    function getEmojiUnavailableReasons(categoryEmojis) {
      const obj = channel(guildId[19]);
      const obj2 = { categoryEmojis, channel, guildId: getEmojiUnavailableReasons, intention, bypassPremiumEmojiEntitlement };
      return obj.getEmojiUnavailableReasons(obj2);
    }
    const intention = stateFromStores.getGroupedCustomEmoji();
    channel = [];
    addCustomEmojiCategory(stateFromStoresArray.getFlattenedGuildIds(), allEmojis.GUILD);
    const categories = suggestedEmojis.categories;
    return categories.reduce((arr, id) => {
      let intl;
      let intl2;
      let intl3;
      let obj6;
      if (id === metroImportAll.TOP_GUILD_EMOJI) {
        const obj3 = { categoryEmojis: allEmojis, channel, guildId, intention, bypassPremiumEmojiEntitlement: flag };
        const obj8 = EmojiUtilsDefault;
        const emojiUnavailableReasons = obj8.getEmojiUnavailableReasons(obj3);
        const emojisUnfiltered = emojiUnavailableReasons.emojisUnfiltered;
        if (null != emojisUnfiltered) {
          if (0 !== emojisUnfiltered.length) {
            const push4 = arr.push;
            const obj4 = { type: constants.TOP_GUILD_EMOJI, id, name: intl3.formatToPlainString(intl13.t.W6Wi1X, obj6), isNitroLocked: false, emojis: emojisUnfiltered, emojisDisabled: tmp50 };
            intl3 = intl13.intl;
            obj6 = { guildName: stateFromStores1 };
            push4(obj4);
          }
        }
        return arr;
      } else if (id === metroImportAll.RECENT) {
        const items = [, ];
        ({ REACTION: arr4[0], DEFAULT_REACT_EMOJI: arr4[1] } = closure_18);
        const obj7 = { categoryEmojis: items.includes(intention) ? stateFromStoresArray1 : stateFromStoresArray, channel, guildId, intention, bypassPremiumEmojiEntitlement: flag };
        const obj5 = EmojiUtilsDefault;
        const emojiUnavailableReasons1 = obj5.getEmojiUnavailableReasons(obj7);
        const emojisUnfiltered1 = emojiUnavailableReasons1.emojisUnfiltered;
        if (null != emojisUnfiltered1) {
          if (0 !== emojisUnfiltered1.length) {
            const push3 = arr.push;
            const obj9 = { type: constants.RECENT, id, name: intl2.string(intl13.t["5TvaSm"]), isNitroLocked: false, emojis: emojisUnfiltered1, emojisDisabled: tmp37 };
            intl2 = intl13.intl;
            push3(obj9);
          }
        }
        return arr;
      } else if (id === metroImportAll.FAVORITES) {
        const obj10 = { categoryEmojis: stateFromStoresArray2, channel, guildId, intention, bypassPremiumEmojiEntitlement: flag };
        const obj2 = EmojiUtilsDefault;
        const emojiUnavailableReasons2 = obj2.getEmojiUnavailableReasons(obj10);
        const emojisUnfiltered2 = emojiUnavailableReasons2.emojisUnfiltered;
        if (null != emojisUnfiltered2) {
          if (0 !== emojisUnfiltered2.length) {
            const push2 = arr.push;
            const obj11 = { type: constants.FAVORITES, id, name: intl.string(intl13.t.y3LQCG), isNitroLocked: false, emojis: emojisUnfiltered2, emojisDisabled: tmp22 };
            intl = intl13.intl;
            push2(obj11);
          }
        }
        return arr;
      } else if (id === metroImportAll.CUSTOM) {
        let found = channel;
        arr = channel;
        if (!closure_5) {
          found = arr.filter((type) => {
            if (type.type === constants.GUILD) {
              flag = type.guild.id === getEmojiUnavailableReasons;
            } else {
              type = type.type;
              flag = false;
            }
            return flag;
          });
        }
        const push = arr.push;
        const items1 = [];
        HermesBuiltin.arraySpread(items1, found, 0);
        HermesBuiltin.apply(push, items1, arr);
      } else {
        const obj = { type: constants.UNICODE, id, name: id, isNitroLocked: false };
        arr.push(obj);
      }
      return arr;
    }, []);
  }, items7);
  const items8 = [CHAT, suggestedEmojis];
  const memo1 = flag.useMemo(function() {
    let intl;
    let items;
    let locked;
    let unlocked;
    if (CHAT === constants.CHAT) {
      const tmp17 = suggestedEmojis;
      if (null != suggestedEmojis) {
        ({ unlocked, locked } = tmp17);
        if (0 === unlocked.length) {
          if (0 === locked.length) {
            return null;
          }
        }
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set();
        for (const item10015 of locked) {
          if (null != item10015.id) {
            let addResult = set.add(tmp5.id);
          }
          continue;
        }
        const obj = { type: allEmojis.SUGGESTED, id: metroImportAll.SUGGESTED, name: intl.string(intl13.t.YUcvdQ), isNitroLocked: false, emojis: items, emojisDisabled: set };
        intl = intl13.intl;
        items = [];
        HermesBuiltin.arraySpread(items, locked, HermesBuiltin.arraySpread(items, unlocked, 0));
        return obj;
      }
    }
    return null;
  }, items8);
  let tmp19 = memo;
  if (null != memo1) {
    const items9 = [memo1];
    let tmp20 = items9;
    let tmp21 = memo;
    HermesBuiltin.arraySpread(items9, memo, 1);
    tmp19 = items9;
  }
  return tmp19;
}
export function getUnicodeEmojiCategories() {
  const obj = UnicodeEmojisDefault;
  const categories = obj.getCategories();
  return categories.map((id) => ({ type: constants.UNICODE, id, name: id, isNitroLocked: false }));
}
export function trackPremiumSettingsPaneOpened(getGuildId) {
  let CUSTOM_STATUS_MODAL;
  let guildId;
  if (getGuildId != null) {
    guildId = getGuildId.getGuildId();
  }
  const obj = { location_page: null != guildId ? authStore2.GUILD_CHANNEL : authStore2.DM_CHANNEL, location_section: CUSTOM_STATUS_MODAL };
  const track = AnalyticsUtilsDefault.track;
  const PREMIUM_PROMOTION_OPENED = unpackModuleId.PREMIUM_PROMOTION_OPENED;
  AnalyticsUtilsDefault;
  if (null != getGuildId) {
    CUSTOM_STATUS_MODAL = map1.EMOJI_PICKER_POPOUT;
  } else {
    CUSTOM_STATUS_MODAL = map1.CUSTOM_STATUS_MODAL;
  }
  track(PREMIUM_PROMOTION_OPENED, obj);
}
export function trackEmojiSearchStart(location, arg1) {
  let EMOJI;
  const obj = ExpressionPickerSession;
  const result = obj.recordExpressionPickerSearch();
  const obj2 = { search_type: EMOJI, location };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_STARTED = unpackModuleId.SEARCH_STARTED;
  AppAnalyticsUtilsDefault;
  const obj3 = ExpressionPickerSession;
  const merged = Object.assign(obj3.getSearchSessionPayload());
  if (constants8.REACTION === arg1) {
    EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp6.AUTO_SUGGESTION === arg1) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  const EmojiPickerStore = ExpressionPickerGridStores.EmojiPickerStore;
  const analyticsId = EmojiPickerStore.getAnalyticsId();
  if (null != analyticsId) {
    let obj5;
    if ("" !== analyticsId) {
      obj5 = { load_id: analyticsId };
      const obj4 = { load_id: analyticsId };
    }
    const merged1 = Object.assign(obj5);
    trackWithMetadata(SEARCH_STARTED, obj2);
  }
  obj5 = {};
}
export function trackEmojiSearchResultsViewed(arg0) {
  let EMOJI;
  let _location;
  let intention;
  let loadId;
  let numEmojiLocked;
  let searchQuery;
  let totalResults;
  ({ intention, loadId } = arg0);
  ({ totalResults, numEmojiLocked, location: _location, searchQuery } = arg0);
  const obj = { search_type: EMOJI, total_results: totalResults, num_results_locked: numEmojiLocked, query: searchQuery, location: _location };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_RESULT_VIEWED = unpackModuleId.SEARCH_RESULT_VIEWED;
  AppAnalyticsUtilsDefault;
  const obj2 = ExpressionPickerSession;
  const merged = Object.assign(obj2.getSearchSessionPayload());
  if (constants8.REACTION === intention) {
    EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp3.AUTO_SUGGESTION === intention) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  if (null != loadId) {
    let obj4;
    if ("" !== loadId) {
      obj4 = { load_id: loadId };
      const obj3 = { load_id: loadId };
    }
    const merged1 = Object.assign(obj4);
    trackWithMetadata(SEARCH_RESULT_VIEWED, obj);
  }
  obj4 = {};
}
export function trackEmojiSearchSelect(arg0) {
  let EMOJI;
  let _location;
  let emoji;
  let emojiSuggestions;
  let index;
  let intention;
  let isLocked;
  let messageId;
  let searchQuery;
  ({ emoji, emojiSuggestions, intention } = arg0);
  ({ searchQuery, isLocked, location: _location, index, messageId } = arg0);
  const obj = ExpressionPickerSession;
  const result = obj.recordExpressionPickerSelection();
  let name = emoji.uniqueName;
  if (name == null) {
    name = emoji.name;
  }
  if (constants8.REACTION === intention) {
    EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp4.AUTO_SUGGESTION === intention) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  const obj3 = { search_type: EMOJI, location: _location, emoji_name: name, is_custom: null != emoji.id, is_animated: emoji.animated, is_locked: isLocked, query: searchQuery, index_num: index };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_RESULT_SELECTED = unpackModuleId.SEARCH_RESULT_SELECTED;
  AppAnalyticsUtilsDefault;
  const tmpResult = ExpressionPickerSession;
  const merged = Object.assign(tmpResult.getSearchResultSelectedPayload());
  ({ guildId: obj2.expression_guild_id, id: obj2.emoji_id } = emoji);
  let loadId;
  if (emojiSuggestions != null) {
    loadId = emojiSuggestions.loadId;
  }
  if (loadId == null) {
    const EmojiPickerStore = tmp(11434).EmojiPickerStore;
    loadId = EmojiPickerStore.getAnalyticsId();
  }
  if (null != loadId) {
    let obj5;
    if ("" !== loadId) {
      obj5 = { load_id: loadId };
      const obj4 = { load_id: loadId };
    }
    const merged1 = Object.assign(obj5);
    let length;
    if (emojiSuggestions != null) {
      results = emojiSuggestions.results;
      if (results != null) {
        length = results.length;
      }
    }
    obj3.total_results = length;
    let found;
    if (emojiSuggestions != null) {
      const results1 = emojiSuggestions.results;
      if (results1 != null) {
        const mapped = results1.map((emoji) => emoji.emoji.id);
        found = mapped.filter((item) => null != item);
      }
    }
    obj3.emoji_suggestion_ids = found;
    obj3.message_id = messageId;
    trackWithMetadata(SEARCH_RESULT_SELECTED, obj3);
  }
  obj5 = {};
}
export function trackEmojiSearchEmpty(arg0) {
  let EMOJI;
  let _location;
  let intention;
  let loadId;
  let searchQuery;
  ({ intention, loadId } = arg0);
  ({ location: _location, searchQuery } = arg0);
  const obj = { search_type: EMOJI, query: searchQuery, location: _location };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_RESULT_EMPTY = unpackModuleId.SEARCH_RESULT_EMPTY;
  AppAnalyticsUtilsDefault;
  const obj2 = ExpressionPickerSession;
  const merged = Object.assign(obj2.getSearchSessionPayload());
  if (constants8.REACTION === intention) {
    EMOJI = constants7.EMOJI_REACTION;
  } else if (tmp3.AUTO_SUGGESTION === intention) {
    EMOJI = constants7.EMOJI_AUTO_SUGGESTION;
  } else {
    EMOJI = constants7.EMOJI;
  }
  if (null != loadId) {
    let obj4;
    if ("" !== loadId) {
      obj4 = { load_id: loadId };
      const obj3 = { load_id: loadId };
    }
    const merged1 = Object.assign(obj4);
    trackWithMetadata(SEARCH_RESULT_EMPTY, obj);
  }
  obj4 = {};
}
export function trackEmojiFocus(arg0) {
  let emoji;
  let newlyAddedHighlight;
  let position;
  let subCategory;
  ({ emoji, subCategory } = arg0);
  ({ position, newlyAddedHighlight } = arg0);
  let str;
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const EXPRESSION_PICKER_EXPRESSION_FOCUS = unpackModuleId.EXPRESSION_PICKER_EXPRESSION_FOCUS;
  AppAnalyticsUtilsDefault;
  if (subCategory != null) {
    str = subCategory.toString();
  }
  const obj = { expression_section: str, newly_added_highlight: newlyAddedHighlight, emoji_id: emoji.id, emoji_name: emoji.name, emoji_animated: emoji.animated, emoji_position: position };
  trackWithMetadata(EXPRESSION_PICKER_EXPRESSION_FOCUS, obj);
}
export function trackEmojiSelect(arg0) {
  let EMOJI_PICKER_EMOJI_CLICKED;
  let EXPRESSION_PICKER_EXPRESSION_SELECTED;
  let _location;
  let category;
  let emoji;
  let isBurstReaction;
  let lockedReason;
  let messageId;
  let newlyAddedHighlight;
  let pickerIntention;
  let position;
  let str;
  let subCategory;
  let visibleRowIndex;
  ({ emoji, pickerIntention, subCategory } = arg0);
  ({ location: _location, category } = arg0);
  if (subCategory === undefined) {
    subCategory = constants3.NONE;
  }
  ({ isBurstReaction, lockedReason } = arg0);
  ({ position, newlyAddedHighlight, messageId, visibleRowIndex } = arg0);
  const obj = ExpressionPickerSession;
  const result = obj.recordExpressionPickerSelection();
  if (constants8.REACTION === pickerIntention) {
    EMOJI_PICKER_EMOJI_CLICKED = isBurstReaction ? tmp7.EMOJI_PICKER_SUPER_REACTION_EMOJI_CLICKED : tmp7.EMOJI_PICKER_REACTION_EMOJI_CLICKED;
  } else if (tmp4.STATUS === pickerIntention) {
    EMOJI_PICKER_EMOJI_CLICKED = PremiumUpsellTypes.EMOJI_PICKER_STATUS_EMOJI_CLICKED;
  } else {
    EMOJI_PICKER_EMOJI_CLICKED = PremiumUpsellTypes.EMOJI_PICKER_EMOJI_CLICKED;
  }
  let name = emoji.uniqueName;
  if (name == null) {
    name = emoji.name;
  }
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  AppAnalyticsUtilsDefault;
  if (null != lockedReason) {
    EXPRESSION_PICKER_EXPRESSION_SELECTED = unpackModuleId.EXPRESSION_PICKER_LOCKED_EXPRESSION_SELECTED;
  } else {
    EXPRESSION_PICKER_EXPRESSION_SELECTED = unpackModuleId.EXPRESSION_PICKER_EXPRESSION_SELECTED;
  }
  const obj2 = { type: EMOJI_PICKER_EMOJI_CLICKED, location: _location, expression_id: emoji.id, expression_name: name, expression_guild_id: emoji.guildId, is_custom: null != emoji.id, is_animated: emoji.animated, expression_picker_section: category, expression_section: str, emoji_position: position, newly_added_highlight: newlyAddedHighlight, is_burst: isBurstReaction, message_id: messageId };
  str = undefined;
  if (subCategory != null) {
    str = subCategory.toString();
  }
  let tmp12 = null != lockedReason;
  if (tmp12) {
    tmp12 = { locked_reason: authStore4[lockedReason], visible_row_index: visibleRowIndex };
    const obj3 = { locked_reason: authStore4[lockedReason], visible_row_index: visibleRowIndex };
  }
  const merged = Object.assign(tmp12);
  trackWithMetadata(EXPRESSION_PICKER_EXPRESSION_SELECTED, obj2);
}
export function trackEmojiFavorited(emoji) {
  emoji = emoji.emoji;
  let name = emoji.uniqueName;
  const _location = emoji.location;
  if (name == null) {
    name = emoji.name;
  }
  const obj = AppAnalyticsUtilsDefault;
  const obj2 = { location: _location, expression_type: ExpressionPickerViewType.EMOJI, expression_id: emoji.id, expression_name: name, expression_guild_id: emoji.guildId, is_custom: null != emoji.id, is_animated: emoji.animated };
  obj.trackWithMetadata(unpackModuleId.EXPRESSION_FAVORITED, obj2);
}
export const throttledTrackEmojiAutoSuggestDisplayed = throttleResult;
export function getAriaIdForEmojiCategory(type, name) {
  let id;
  if (type.type === constants2.GUILD) {
    let str = "";
    if (null != name) {
      str = name.name;
    }
    id = str;
  } else {
    id = type.id;
  }
  return id;
}
export function getStringForEmojiCategory(PREMIUM_UPSELL, guildName) {
  if (metroImportAll.TOP_GUILD_EMOJI === PREMIUM_UPSELL) {
    const intl12 = intl13.intl;
    const obj = { guildName };
    return intl12.formatToPlainString(intl13.t.W6Wi1X, obj);
  } else if (metroImportAll.RECENT === PREMIUM_UPSELL) {
    const intl11 = intl13.intl;
    return intl11.string(intl13.t["5TvaSm"]);
  } else if (metroImportAll.FAVORITES === PREMIUM_UPSELL) {
    const intl10 = intl13.intl;
    return intl10.string(intl13.t.y3LQCG);
  } else if (metroImportAll.ACTIVITY === PREMIUM_UPSELL) {
    const intl9 = intl13.intl;
    return intl9.string(intl13.t.O783tR);
  } else if (metroImportAll.FLAGS === PREMIUM_UPSELL) {
    const intl8 = intl13.intl;
    return intl8.string(intl13.t.vvaizu);
  } else if (metroImportAll.FOOD === PREMIUM_UPSELL) {
    const intl7 = intl13.intl;
    return intl7.string(intl13.t.ldm9aY);
  } else if (metroImportAll.NATURE === PREMIUM_UPSELL) {
    const intl6 = intl13.intl;
    return intl6.string(intl13.t.egIBDH);
  } else if (metroImportAll.OBJECTS === PREMIUM_UPSELL) {
    const intl5 = intl13.intl;
    return intl5.string(intl13.t.gWm7Mk);
  } else if (metroImportAll.PEOPLE === PREMIUM_UPSELL) {
    const intl4 = intl13.intl;
    return intl4.string(intl13.t.GX594D);
  } else if (metroImportAll.SYMBOLS === PREMIUM_UPSELL) {
    const intl3 = intl13.intl;
    return intl3.string(intl13.t.QXMYAb);
  } else if (metroImportAll.TRAVEL === PREMIUM_UPSELL) {
    const intl2 = intl13.intl;
    return intl2.string(intl13.t.w33hIP);
  } else if (metroImportAll.PREMIUM_UPSELL === PREMIUM_UPSELL) {
    const intl = intl13.intl;
    return intl.string(intl13.t.pAF6xE);
  } else {
    let tmp3 = guildName;
    if (guildName == null) {
      tmp3 = PREMIUM_UPSELL;
    }
    return tmp3;
  }
}
export function useEmojiSearchResults(arg0, channel, intention) {
  let closure_0;
  _require = arg0;
  dependencyMap = intention;
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  let flag = obj.showOnlyUnicode;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = obj.bypassPremiumEmojiEntitlement;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const effect = flag.useEffect(() => {
    const FrecencyUserSettingsActionCreators = closure_0(intention[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  const tmp2 = closure_16(intention);
  const includeExternalGuilds = tmp2;
  const items = [flag2];
  const items1 = [arg0, channel, intention, tmp2, flag, flag2];
  const obj2 = require("get initialized");
  return obj2.useStateFromStores(items, () => {
    const str = closure_0.replace(/^:/, "");
    const replaced = str.replace(/:$/, "");
    let result = null;
    if ("" !== replaced) {
      const obj = { channel, query: replaced, count: 0, intention, includeExternalGuilds, showOnlyUnicode: flag, bypassPremiumEmojiEntitlement: flag2 };
      result = EmojiStore.searchWithoutFetchingLatest(obj);
    }
    return result;
  }, items1, require("get initialized").statesWillNeverBeEqual);
}
export function useFrequentlyUsedEmojis(arg0) {
  let closure_0;
  _require = arg0;
  const effect = react.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  const items = [EmojiStore];
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(items, () => {
    const disambiguatedEmojiContext = suggestedEmojis.getDisambiguatedEmojiContext(guildId);
    return disambiguatedEmojiContext.getFrequentlyUsedEmojisWithoutFetchingLatest();
  });
}
export function useFrequentlyUsedReactionEmojis(guildId) {
  _require = guildId;
  const effect = react.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  const items = [EmojiStore];
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(items, () => {
    const disambiguatedEmojiContext = suggestedEmojis.getDisambiguatedEmojiContext(guildId);
    return disambiguatedEmojiContext.getFrequentlyUsedReactionEmojisWithoutFetchingLatest();
  });
}
export function useFavoriteEmojis(arg0) {
  let closure_0;
  _require = arg0;
  const effect = react.useEffect(() => {
    const FrecencyUserSettingsActionCreators = CHAT(guildId[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  const items = [EmojiStore];
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(items, () => suggestedEmojis.getDisambiguatedEmojiContext(guildId).favoriteEmojisWithoutFetchingLatest);
}
export function useIsFavoriteEmoji(guildId, customEmojiFromJoinedGuild) {
  _require = guildId;
  let closure_1 = customEmojiFromJoinedGuild;
  const effect = react.useEffect(() => {
    const FrecencyUserSettingsActionCreators = guildId(dependencyMap[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  const items = [EmojiStore];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    let result = null != customEmojiFromJoinedGuild;
    if (result) {
      const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(guildId);
      result = disambiguatedEmojiContext.isFavoriteEmojiWithoutFetchingLatest(tmp);
    }
    return result;
  });
}
export function useEmojiInPriorityOrder(arg0) {
  let closure_0;
  _require = arg0;
  const effect = react.useEffect(() => {
    const FrecencyUserSettingsActionCreators = closure_0(dependencyMap[25]).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
  }, []);
  const items = [EmojiStore];
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(items, () => {
    const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(closure_0);
    return disambiguatedEmojiContext.getEmojiInPriorityOrderWithoutFetchingLatest();
  });
}
export function getEmojiSubCategory(arr, arr2, arg2) {
  if (null == arg2) {
    return constants3.NONE;
  } else {
    let TOP_GUILD_EMOJI;
    const mapped = arr.map((id) => {
      let name = id.id;
      if (name == null) {
        name = id.uniqueName;
      }
      if (name == null) {
        name = id.name;
      }
      return name;
    });
    const mapped1 = arr2.map((id) => id.id);
    if (mapped.includes(arg2)) {
      TOP_GUILD_EMOJI = constants3.TOP_GUILD_EMOJI;
    } else {
      TOP_GUILD_EMOJI = mapped1.includes(arg2) ? tmp3.NEWLY_ADDED_EMOJI : tmp3.NONE;
    }
    return TOP_GUILD_EMOJI;
  }
}
export function getSearchPlaceholder(arg0, arg1) {
  let stringResult1;
  if (arg0 === constants8.REACTION) {
    let stringResult;
    const intl2 = intl13.intl;
    const string = intl2.string;
    const t = intl13.t;
    if (arg1) {
      stringResult = string(t["h7ES+n"]);
    } else {
      stringResult = string(t["6any2A"]);
    }
    stringResult1 = stringResult;
  } else {
    const intl = intl13.intl;
    stringResult1 = intl.string(intl13.t.KgK5qg);
  }
  return stringResult1;
}
