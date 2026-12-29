// Module ID: 19318
// Function ID: 19319
// Name: useSoundGrid
// Dependencies: [32, 19, 5250, 5262, 5330, 5302, 1392, 5594, 6911, 1394, 6913, 8690, 19319, 504, 2183, 19320, 9348, 5935, 19321, 2]
// Exports: addNitroPremiumSoundsSection, default, useSearchCategories

// Module 19318 (useSoundGrid)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import SoundboardTypes from "SoundboardTypes" /* 6913 */;
import useManageResourcePermissions from "useManageResourcePermissions" /* 9348 */;
import useSoundOrganizer from "useSoundOrganizer" /* 19319 */;
import TopSoundboardSoundsActionCreators from "TopSoundboardSoundsActionCreators" /* 19321 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import UserStore from "UserStore" /* 1392 */;
import SoundboardStore from "SoundboardStore" /* 5594 */;
import SoundboardConstants from "SoundboardConstants" /* 6911 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c12, lockedCustomSoundCount, set, unlockedCustomSoundCount;

let closure_12;
let unpackModuleId;
function createSoundItems(arg0, fn) {
  let arr = arg0;
  if (null != fn) {
    arr = fn(arg0);
  }
  return arr.map((sound, index) => {
    const obj = { type: categories(length[10]).SoundboardSoundItemType.SOUND, sound, index };
    return obj;
  });
}
let react = react_mod;
({ DEFAULT_SOUND_GUILD_ID: unpackModuleId, EMPTY_SOUND_LIST: closure_12 } = SoundboardConstants);
const PremiumTypes = PremiumConstants.PremiumTypes;
let result = size.fileFinishedImporting("modules/soundboard/useSoundGrid.tsx");

export default function useSoundGrid(guild_id) {
  let hasNitro;
  _require = guild_id;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.filterOutEmptyCurrentGuild;
  if (flag === undefined) {
    flag = false;
  }
  let favoritableNitroPremiumSounds = obj.favoritableNitroPremiumSounds;
  if (favoritableNitroPremiumSounds === undefined) {
    favoritableNitroPremiumSounds = c12;
  }
  let flag2 = arg2;
  if (arg2 === undefined) {
    flag2 = false;
  }
  let soundOrganizer;
  let sortedGuildIdsForSoundboard;
  let stateFromStores1;
  let obj2 = require("get initialized");
  let items = [soundOrganizer];
  const stateFromStores = obj2.useStateFromStores(items, () => soundOrganizer.getCurrentUser());
  let obj3 = flag(favoritableNitroPremiumSounds[14]);
  const isPremiumResult = obj3.isPremium(stateFromStores, stateFromStores1.TIER_2);
  react = isPremiumResult;
  let obj4 = require("get initialized");
  let items1 = [sortedGuildIdsForSoundboard];
  let tmp3 = flag2(obj4.useStateFromStoresArray(items1, () => {
    const items = [sortedGuildIdsForSoundboard.getSounds(), sortedGuildIdsForSoundboard.getFavorites(), sortedGuildIdsForSoundboard.getFrequentlyUsedSoundIds(), sortedGuildIdsForSoundboard.isFetching()];
    return items;
  }), 4);
  const allSounds = tmp3[0];
  let tmp5 = tmp3[1];
  let guild = tmp5;
  let tmp6 = tmp3[2];
  let closure_7 = tmp6;
  let tmp7 = tmp3[3];
  const isFetching = tmp7;
  let obj5 = require("useSoundOrganizer");
  soundOrganizer = obj5.useSoundOrganizer();
  let obj6 = require("useSortedGuildIdsForSoundboard");
  sortedGuildIdsForSoundboard = obj6.useSortedGuildIdsForSoundboard(guild_id, false);
  let obj7 = require("get initialized");
  let items2 = [guild];
  const stateFromStoresArray = obj7.useStateFromStoresArray(items2, () => {
    const items = [];
    const item = sortedGuildIdsForSoundboard.forEach((item) => {
      guild = guild.getGuild(item);
      if (null != guild) {
        items.push(guild);
      }
    });
    return items;
  });
  let obj8 = flag(favoritableNitroPremiumSounds[14]);
  let result = obj8.canUseSoundboardEverywhere(stateFromStores);
  c12 = result;
  let obj9 = require("get initialized");
  const items3 = [guild];
  stateFromStores1 = obj9.useStateFromStores(items3, () => {
    let guild_id;
    const getGuild = GuildStore.getGuild;
    if (unlockedCustomSoundCount != null) {
      guild_id = unlockedCustomSoundCount.guild_id;
    }
    return getGuild(guild_id);
  });
  let obj10 = require("get initialized");
  const items4 = [closure_7];
  const items5 = [stateFromStores1];
  const stateFromStores2 = obj10.useStateFromStores(items4, () => {
    const obj = useManageResourcePermissions;
    return obj.getManageResourcePermissions(stateFromStores1).canCreateExpressions;
  }, items5);
  const items6 = [tmp6, tmp5, allSounds, sortedGuildIdsForSoundboard, favoritableNitroPremiumSounds];
  const memo = react.useMemo(() => {
    const items = [];
    items[HermesBuiltin.arraySpread(items, sortedGuildIdsForSoundboard, 0)] = stateFromStoresArray;
    const items1 = [
      ...items.flatMap((item) => {
        let value = allSounds.get(item);
        if (value == null) {
          value = c12;
        }
        return value.map((soundId) => soundId.soundId);
      }),
      ...favoritableNitroPremiumSounds.map((soundId) => soundId.soundId)
    ];
    set = new Set(items1);
    const found = closure_7.filter((item) => {
      const hasItem = set.has(item);
      const hasItem1 = !hasItem && set.has(item);
      return hasItem1;
    });
    return found.slice(0, 3);
  }, items6);
  let obj11 = require("get initialized");
  const items7 = [isFetching, allSounds, guild];
  const stateFromStores3 = obj11.useStateFromStores(items7, () => {
    const voiceChannelId = isFetching.getVoiceChannelId();
    let channel = null;
    if (null != voiceChannelId) {
      channel = first.getChannel(voiceChannelId);
    }
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    guild = undefined;
    if (null != guild_id) {
      guild = guild.getGuild(channel.guild_id);
    }
    return guild;
  });
  const tmp16 = flag(favoritableNitroPremiumSounds[17])(() => {
    let id;
    const maybeFetchTopSoundboardSoundsByGuild = TopSoundboardSoundsActionCreators.maybeFetchTopSoundboardSoundsByGuild;
    TopSoundboardSoundsActionCreators;
    if (stateFromStores3 != null) {
      id = stateFromStores3.id;
    }
    const result = maybeFetchTopSoundboardSoundsByGuild(id);
  });
  let obj12 = require("get initialized");
  const items8 = [sortedGuildIdsForSoundboard];
  const stateFromStoresArray1 = obj12.useStateFromStoresArray(items8, () => {
    let id;
    const getTopSoundboardSoundIds = SoundboardStore.getTopSoundboardSoundIds;
    if (stateFromStores3 != null) {
      id = stateFromStores3.id;
    }
    return getTopSoundboardSoundIds(id);
  });
  const items9 = [stateFromStoresArray1];
  const memo1 = react.useMemo(() => stateFromStoresArray1.slice(0, 3), items9);
  const items10 = [sortedGuildIdsForSoundboard, allSounds, tmp5, false, stateFromStores1, stateFromStores2, flag, result, stateFromStoresArray, flag2, tmp7, isPremiumResult, soundOrganizer, memo, stateFromStores3, memo1, favoritableNitroPremiumSounds];
  return react.useMemo(() => {
    let arr2;
    let id;
    let obj11;
    let obj14;
    let obj15;
    let obj17;
    let obj4;
    let obj9;
    let result;
    let result1;
    let result2;
    let tmp2;
    let value5;
    function addTopSoundsSection(items, id, arg2) {
      let obj3;
      let topSoundIds;
      ({ allSounds, topSoundIds } = arg2);
      const obj = {};
      let items1 = allSounds.get(id.id);
      if (items1 == null) {
        items1 = [];
      }
      for (const item10014 of items1) {
        obj[item10014.soundId] = item10014;
        continue;
      }
      items = [];
      for (const item10022 of topSoundIds) {
        let tmp = obj[item10022];
        if (null != tmp) {
          let arr = items.push(tmp2);
        }
        continue;
      }
      if (0 !== items.length) {
        const push = items.push;
        const obj2 = { key: unlockedCustomSoundCount(favoritableNitroPremiumSounds[10]).SoundboardSoundGridSectionType.TOP_SOUNDS, categoryInfo: obj3, items: stateFromStores2(items) };
        obj3 = { type: unlockedCustomSoundCount(favoritableNitroPremiumSounds[10]).SoundboardSoundGridSectionType.TOP_SOUNDS, guild: id };
        push(obj2);
      }
    }
    function _addSectionForPotentialSoundIds(sortSoundsFn) {
      let additionalSounds;
      let closure_129_0;
      let guildIds;
      let obj3;
      let potentialSoundIdsForSection;
      let sectionType;
      let sections;
      ({ sections, guildIds, allSounds: closure_129_0, potentialSoundIdsForSection } = sortSoundsFn);
      ({ sectionType, additionalSounds } = sortSoundsFn);
      sortSoundsFn = sortSoundsFn.sortSoundsFn;
      if (additionalSounds === undefined) {
        additionalSounds = closure_1_12;
      }
      const obj = {};
      const items = [];
      items[HermesBuiltin.arraySpread(items, guildIds, 0)] = stateFromStoresArray;
      const items1 = [];
      items1[HermesBuiltin.arraySpread(items1, items.map((item) => {
        let items = closure_1_0.get(item);
        if (items == null) {
          items = [];
        }
        return items;
      }), 0)] = additionalSounds;
      for (const item10028 of items1) {
        function _loop(item10034) {
          let closure_0 = item10034;
          if (null != potentialSoundIdsForSection.find((item) => item === soundId.soundId)) {
            obj[item10034.soundId] = item10034;
          }
        }
        for (const item10034 of item10028) {
          let _loopResult = _loop(item10034);
          continue;
        }
        continue;
      }
      const items2 = [];
      const iter = potentialSoundIdsForSection[Symbol.iterator]();
      while (iter !== undefined) {
        let tmp6 = obj[iter.next()];
        if (null != tmp6) {
          let arr = items2.push(tmp7);
        }
        continue;
      }
      const arr4 = stateFromStores2(items2, sortSoundsFn);
      if (arr4.length > 0) {
        const obj2 = { key: sectionType, categoryInfo: obj3, items: arr4 };
        obj3 = { type: sectionType };
        sections.push(obj2);
      }
    }
    function addGuildsSections(arg0) {
      let currentGuildId;
      let guilds;
      let obj2;
      let sections;
      let sortSoundsFn;
      ({ sections, guilds, allSounds } = arg0);
      ({ currentGuildId, hasNitro, sortSoundsFn } = arg0);
      const iter = guilds[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp2 = nextResult;
        if (nextResult.id !== currentGuildId) {
          let tmp9 = stateFromStores2;
          let items = allSounds.get(tmp2.id);
          if (items == null) {
            items = [];
          }
          let tmp9Result = tmp9(items, sortSoundsFn);
          if (tmp9Result.length > 0) {
            let obj = { categoryInfo: obj2, key: tmp2.id, items: tmp3 };
            obj2 = { type: unlockedCustomSoundCount(favoritableNitroPremiumSounds[10]).SoundboardSoundGridSectionType.GUILD, guild: tmp2, isNitroLocked: !hasNitro };
            let push = sections.push;
            let arr = push(obj);
          }
        }
        continue;
      }
    }
    unlockedCustomSoundCount = 0;
    lockedCustomSoundCount = 0;
    let items = [];
    let tmp = flag2;
    if (tmp) {
      let value = allSounds.get(unpackModuleId);
      const obj16 = allSounds;
      const tmp37 = unpackModuleId;
      if (value == null) {
        value = authStore2;
      }
      let obj2 = {
        key: SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS,
        categoryInfo: obj4,
        items: result.map((sound, index) => {
            const obj = { type: categories(length[10]).SoundboardSoundItemType.SOUND, sound, index };
            return obj;
          })
      };
      const push5 = items.push;
      obj4 = { type: SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS };
      const sortSoundsOldestToNewestCreationDate3 = useSoundOrganizer.sortSoundsOldestToNewestCreationDate;
      result = value;
      if (null != sortSoundsOldestToNewestCreationDate3) {
        result = sortSoundsOldestToNewestCreationDate3(value);
      }
      push5(obj2);
      const obj5 = { categories: items, availableSounds: value5, isFetching, soundCounts: { favoriteSoundCount: 0, unlockedCustomSoundCount: 0, lockedCustomSoundCount: 0 } };
      value5 = obj16.get(tmp37);
      if (value5 == null) {
        value5 = authStore2;
      }
      obj15 = obj5;
    } else {
      let tmp3 = null;
      if (null != stateFromStores3) {
        let obj = { allSounds, topSoundIds: memo1 };
        let tmp4 = allSounds;
        let tmp5 = memo1;
        let tmp6 = addTopSoundsSection(items, tmp2, obj);
      }
      let tmp7 = sortedGuildIdsForSoundboard;
      let obj3 = allSounds;
      let tmp8 = globalThis;
      const _Array = Array;
      let tmp9 = guild;
      let tmp10 = require;
      const obj6 = { sections: items, guildIds: sortedGuildIdsForSoundboard, allSounds, potentialSoundIdsForSection: Array.from(guild), sectionType: SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES, sortSoundsFn: useSoundOrganizer.sortSoundsOldestToNewestFavoriteDate, additionalSounds: favoritableNitroPremiumSounds };
      _addSectionForPotentialSoundIds(obj6);
      if (undefined !== stateFromStores1) {
        let tmp19 = flag;
        let value6 = obj3.get(tmp14.id);
        const tmp45 = stateFromStores2;
        if (value6 == null) {
          value6 = [];
        }
        let tmp46Result = value6;
        if (null != soundOrganizer) {
          tmp46Result = tmp46(value6);
        }
        const mapped = tmp46Result.map((sound, index) => {
          const obj = { type: categories(length[10]).SoundboardSoundItemType.SOUND, sound, index };
          return obj;
        });
        const length = value6.length;
        const tmp10Result = tmp10(8690);
        const tmp17 = !(length < tmp10Result.getMaxSoundboardSlots(stateFromStores1) && tmp45) && 0 !== mapped.length || tmp19;
        if (!tmp17) {
          let push = mapped.push;
          const obj7 = { type: tmp10(6913).SoundboardSoundItemType.ADD_SOUND, guild: stateFromStores1 };
          let arr = push(obj7);
        }
        if (tmp19) {
          tmp19 = tmp16;
        }
        if (!tmp19) {
          const obj8 = { categoryInfo: obj9, key: stateFromStores1.id, items: mapped };
          const push2 = items.push;
          obj9 = { type: tmp10(6913).SoundboardSoundGridSectionType.GUILD, guild: stateFromStores1, isNitroLocked: false };
          push2(obj8);
        }
      }
      if (!c12) {
        let value7 = obj3.get(unpackModuleId);
        if (value7 == null) {
          value7 = authStore2;
        }
        const push3 = items.push;
        const obj10 = {
          key: tmp10(6913).SoundboardSoundGridSectionType.DEFAULTS,
          categoryInfo: obj11,
          items: result1.map((sound, index) => {
                const obj = { type: categories(length[10]).SoundboardSoundItemType.SOUND, sound, index };
                return obj;
              })
        };
        obj11 = { type: tmp10(6913).SoundboardSoundGridSectionType.DEFAULTS };
        const sortSoundsOldestToNewestCreationDate = tmp10(19319).sortSoundsOldestToNewestCreationDate;
        result1 = value7;
        if (null != sortSoundsOldestToNewestCreationDate) {
          result1 = sortSoundsOldestToNewestCreationDate(value7);
        }
        push3(obj10);
      }
      const obj12 = { sections: items, guilds: stateFromStoresArray, currentGuildId: id, allSounds: obj3, hasNitro, sortSoundsFn: soundOrganizer };
      id = undefined;
      if (stateFromStores1 != null) {
        id = tmp14.id;
      }
      addGuildsSections(obj12);
      if (c12) {
        let value8 = obj3.get(unpackModuleId);
        if (value8 == null) {
          value8 = authStore2;
        }
        const push4 = items.push;
        const obj13 = {
          key: tmp10(6913).SoundboardSoundGridSectionType.DEFAULTS,
          categoryInfo: obj14,
          items: result2.map((sound, index) => {
                const obj = { type: categories(length[10]).SoundboardSoundItemType.SOUND, sound, index };
                return obj;
              })
        };
        obj14 = { type: tmp10(6913).SoundboardSoundGridSectionType.DEFAULTS };
        const sortSoundsOldestToNewestCreationDate2 = tmp10(19319).sortSoundsOldestToNewestCreationDate;
        result2 = value8;
        if (null != sortSoundsOldestToNewestCreationDate2) {
          result2 = sortSoundsOldestToNewestCreationDate2(value8);
        }
        push4(obj13);
      }
      const item = items.forEach((categoryInfo) => {
        if (categoryInfo.categoryInfo.type === unlockedCustomSoundCount(favoritableNitroPremiumSounds[10]).SoundboardSoundGridSectionType.GUILD) {
          if (categoryInfo.categoryInfo.isNitroLocked) {
            closure_1 = closure_1 + categoryInfo.items.length;
          } else {
            closure_0 = closure_0 + categoryInfo.items.length;
          }
        }
      });
      obj15 = { categories: items, availableSounds: arr2.flat(), isFetching, soundCounts: obj17 };
      const _Array2 = Array;
      arr2 = Array.from(obj3.values());
      obj17 = { favoriteSoundCount: tmp9.size, unlockedCustomSoundCount, lockedCustomSoundCount };
    }
    return obj15;
  }, items10);
};
export function addNitroPremiumSoundsSection(arr, arr2, arg2) {
  let obj2;
  const f120443 = (categoryInfo) => categoryInfo.categoryInfo.type === FAVORITES;
  if (0 === arr2.length) {
    return arr;
  } else {
    let found1;
    const obj = {
      key: SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM,
      categoryInfo: obj2,
      items: arr2.map((sound, index) => {
          const obj = { type: categories(length[10]).SoundboardSoundItemType.SOUND, sound, index };
          return obj;
        })
    };
    obj2 = { type: SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM, isNitroLocked: !arg2 };
    const SoundboardSoundGridSectionType = SoundboardTypes.SoundboardSoundGridSectionType;
    const tmp16 = require;
    if (arg2) {
      const FREQUENTLY_USED = SoundboardSoundGridSectionType.FREQUENTLY_USED;
      let found = arr.find(f120443);
      if (found == null) {
        const FAVORITES = tmp16(6913).SoundboardSoundGridSectionType.FAVORITES;
        found = arr.find(f120443);
      }
      found1 = found;
    } else {
      const DEFAULTS = SoundboardSoundGridSectionType.DEFAULTS;
      found1 = arr.find(f120443);
    }
    if (null == found1) {
      let tmp11 = arr;
      if (arg2) {
        const items = [obj];
        HermesBuiltin.arraySpread(items, arr, 1);
        tmp11 = items;
      }
      return tmp11;
    } else {
      const sum = arr.indexOf(found1) + 1;
      const items1 = [];
      const arraySpreadResult3 = HermesBuiltin.arraySpread(items1, arr.slice(0, sum), 0);
      items1[arraySpreadResult3] = obj;
      HermesBuiltin.arraySpread(items1, arr.slice(sum), arraySpreadResult3 + 1);
      return items1;
    }
  }
}
export function useSearchCategories(categories, arg1, arg2) {
  let closure_0 = categories;
  let closure_1 = arg1;
  const length = arg2;
  let items = [categories, arg2.length, arg1];
  return react.useMemo(() => {
    let obj2;
    let tmp;
    if (length.length > 0) {
      let obj = {
        key: SoundboardTypes.SoundboardSoundGridSectionType.SEARCH,
        categoryInfo: obj2,
        items: closure_1.map((sound, index) => {
            const obj = { type: categories(length[10]).SoundboardSoundItemType.SOUND, sound, index };
            return obj;
          })
      };
      const items = [obj];
      tmp = items;
      obj2 = { type: SoundboardTypes.SoundboardSoundGridSectionType.SEARCH };
    } else {
      tmp = categories;
    }
    return tmp;
  }, items);
}
