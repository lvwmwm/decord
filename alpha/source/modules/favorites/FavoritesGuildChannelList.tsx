// Module ID: 19192
// Function ID: 19193
// Name: FavoritesGuildChannelList
// Dependencies: [32, 19, 5249, 5981, 6037, 6330, 5332, 5253, 7785, 5250, 9993, 5262, 5330, 5577, 5302, 6266, 5597, 19193, 5598, 10000, 1082, 9994, 1198, 11017, 12, 11016, 1258, 11003, 2]
// Exports: useFavoritesGuildChannelList

// Module 19192 (FavoritesGuildChannelList)
import Constants from "Constants" /* 1082 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1198 */;
import ChannelListState from "ChannelListState" /* 9994 */;
import GuildSidebarConstants from "GuildSidebarConstants" /* 10000 */;
import LazyLoadedThreadManagerDefault from "LazyLoadedThreadManager" /* 11017 */;
import createFavoritesGuildChannelRecord from "createFavoritesGuildChannelRecord" /* 19193 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5249 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5981 */;
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 6037 */;
import ActiveJoinedThreadsStore from "ActiveJoinedThreadsStore" /* 6330 */;
import JoinedThreadsStore from "JoinedThreadsStore" /* 5332 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import CategoryCollapseStore from "CategoryCollapseStore" /* 7785 */;
import ChannelStore_mod from "ChannelStore" /* 5250 */;
import CollapsedVoiceChannelStore from "CollapsedVoiceChannelStore" /* 9993 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6266 */;
import FavoriteStore from "FavoriteStore" /* 5597 */;
import FavoritesConstants from "FavoritesConstants" /* 5598 */;
import size from "module_2" /* 2 */;

let categoryRecord, closure_7, dependencyMap, id, limit, set, withSuggestionsNotice;

let c10;
let c9;
let closure_20;
let closure_21;
let metroImportAll;
function getMissingFavoriteThreadIds(includeLoading) {
  includeLoading = includeLoading.includeLoading;
  limit = includeLoading.limit;
  const favoriteChannels = FavoriteStore.getFavoriteChannels();
  items = [];
  for (const key10013 in favoriteChannels) {
    if (items.length >= limit) {
      break;
    } else {
      let tmp10 = favoriteChannels[key10013];
      if (tmp10.type !== preloaded_user_settings.FavoriteChannelType.REFERENCE_ORIGINAL) {
        continue;
      } else {
        if (null == tmp10.channelType) {
          continue;
        } else {
          if (!metroImportAll.has(tmp10.channelType)) {
            continue;
          } else {
            if (null != ChannelStore.getChannel(key10013)) {
              continue;
            } else {
              let obj = LazyLoadedThreadManagerDefault;
              let loadState = obj.getLoadState(key10013);
              let tmp6 = "NOT_FOUND" !== loadState;
              if (tmp6) {
                let tmp7 = includeLoading || "LOADING" !== loadState;
                tmp6 = tmp7;
              }
              if (!tmp6) {
                continue;
              } else {
                let arr = items.push(key10013);
                continue;
              }
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
      continue;
    }
  }
  return items;
}
function computeFavoritesState(favoriteChannels, arg1) {
  let _undefined;
  let channelMuted;
  let closure_12;
  let closure_3;
  let closure_4;
  const f140577 = (arg0) => {
    let position;
    let record;
    let sum;
    ({ record, position } = arg0);
    if (record.isGuildVocal()) {
      sum = position + 10000;
    } else {
      sum = position;
    }
    return sum;
  };
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.withSuggestionsNotice;
  if (flag === undefined) {
    flag = false;
  }
  favoriteChannels = undefined;
  set = undefined;
  dependencyMap = undefined;
  let channel2;
  let voiceChannelId;
  items = undefined;
  let obj3;
  let c7;
  let obj4;
  let found1;
  let closure_10;
  let items2;
  ChannelStore = undefined;
  if (favoriteChannels == null) {
    let tmp2 = FavoriteStore;
    favoriteChannels = FavoriteStore.getFavoriteChannels();
  }
  let obj2 = favoriteChannels(11016);
  set = new Set(obj2.getAutoAddedThreadsCategoryIds(favoriteChannels));
  const isGuildCollapsedResult = UserGuildSettingsStore.isGuildCollapsed(id);
  dependencyMap = isGuildCollapsedResult;
  channel2 = ChannelStore.getChannel(SelectedChannelStore.getChannelId());
  voiceChannelId = SelectedChannelStore.getVoiceChannelId();
  items = [];
  obj3 = {};
  for (const key10036 in favoriteChannels) {
    let tmp21 = favoriteChannels[key10036];
    let channel = ChannelStore.getChannel(tmp21.id);
    if (null == channel) {
      continue;
    } else {
      let tmp5 = favoriteChannels;
      let tmp6 = dependencyMap;
      if (tmp21.type === favoriteChannels(1198).FavoriteChannelType.CATEGORY) {
        continue;
      } else {
        let tmp7 = closure_19;
        let tmp8 = closure_19(favoriteChannels, tmp21, channel);
        if (null != tmp21.parentId) {
          if (null != favoriteChannels[tmp21.parentId]) {
            if (favoriteChannels[tmp21.parentId].type === tmp5(1198).FavoriteChannelType.CATEGORY) {
              let parentId = tmp21.parentId;
              if (!(parentId in obj3)) {
                obj3[parentId] = [];
              }
              let arr2 = obj3[parentId];
              let arr = arr2.push(tmp8);
              continue;
            }
          }
        }
        let arr3 = items.push(tmp8);
        continue;
      }
      continue;
    }
    continue;
  }
  c7 = null;
  obj4 = {
    isMuted: false,
    isCollapsed: false,
    position: 0,
    getChannelRecords() {
      return items;
    },
    getShownChannelIds() {
      return items.map((id) => id.id);
    },
    getShownChannelAndThreadIds() {
      return items.map((id) => id.id);
    },
    isEmpty() {
      return 0 === items.length;
    }
  };
  Object.defineProperty(obj4, "channelList", {
    get: function() {
      let c2;
      if (null == closure_7) {
        const self = this;
        ({ isCollapsed: set, isMuted: c2 } = this);
        const arr = set(_undefined[24])(items);
        const mapped = arr.map((isPrivate) => {
          let obj5;
          let tmp10Result;
          if (!isPrivate.isPrivate()) {
            if (!closure_3_14.can(constants.VIEW_CHANNEL, isPrivate)) {
              return null;
            }
          }
          let tmp4 = null != thread;
          if (tmp4) {
            tmp4 = obj.id === isPrivate.id || closure_2_4 === isPrivate.id;
            const tmp5 = obj.id === isPrivate.id || closure_2_4 === isPrivate.id;
          }
          const tmp7 = null != thread && thread.isThread() && thread.parent_id === isPrivate.id;
          if (!tmp4) {
            if (!tmp7) {
              let activeJoinedUnreadThreadsForParent;
              let isMutedResult;
              const tmp8 = closure_1_1;
              if (tmp8) {
                activeJoinedUnreadThreadsForParent = closure_3_6.getActiveJoinedUnreadThreadsForParent(isPrivate.guild_id, isPrivate.id);
              }
              if (activeJoinedUnreadThreadsForParent == null) {
                activeJoinedUnreadThreadsForParent = {};
              }
              obj3 = items(_undefined[21]);
              const threadIds = obj3.computeThreadIds(isPrivate, activeJoinedUnreadThreadsForParent, obj, closure_2_4, closure_2_2);
              const isCollapsedResult = collapsed.isCollapsed(isPrivate.id);
              const tmp10 = items;
              const tmp13 = closure_2_2;
              if (isPrivate.isThread()) {
                isMutedResult = muted.isMuted(isPrivate.id);
              } else {
                isMutedResult = channelMuted.isChannelMuted(isPrivate.guild_id, isPrivate.id);
              }
              const obj2 = { id: isPrivate.id, record: isPrivate, category: self, position: closure_2_0[isPrivate.id].order, threadIds, threadCount: obj5.size(threadIds), isCollapsed: isCollapsedResult, isMuted: isMutedResult, isFirstVoiceChannel: false, subtitle: tmp10Result.computeSubtitle(isPrivate, isCollapsedResult, false) };
              obj5 = closure_1(_undefined[24]);
              tmp10Result = tmp10(_undefined[21]);
              const tmp28 = closure_1;
              if (!tmp4) {
                if (!tmp7) {
                  const tmp28Result = tmp28(_undefined[24]);
                  if (tmp28Result.isEmpty(activeJoinedUnreadThreadsForParent)) {
                    const obj8 = mentionCount;
                    if (mentionCount.getMentionCount(isPrivate.id) <= 0) {
                      if (tmp13) {
                        if (isMutedResult) {
                          return null;
                        }
                      }
                      const tmp29 = closure_1_1;
                      if (tmp29) {
                        if (!isMutedResult) {
                          const tmp30 = closure_1_2;
                          if (!tmp30) {
                            if (!closure_3_10(isPrivate.type)) {
                              if (found1(isPrivate.type)) {
                                if (false === obj8.hasUnread(isPrivate.id)) {
                                  return null;
                                }
                              }
                            }
                          }
                        }
                        return null;
                      }
                      return obj2;
                    }
                  }
                }
              }
              return obj2;
            }
          }
          activeJoinedUnreadThreadsForParent = closure_3_6.getActiveJoinedRelevantThreadsForParent(isPrivate.guild_id, isPrivate.id);
        });
        const found = mapped.filter(favoriteChannels(_undefined[26]).isNotNullish);
        const iter = found.sortBy(f140577);
        closure_7 = iter.value();
      }
      return closure_7;
    },
    set: undefined
  });
  let obj5 = favoriteChannels(11003);
  const favoritesCategories = obj5.getFavoritesCategories(favoriteChannels);
  let found = favoritesCategories.filter((id) => null != id.id);
  let mapped = found.map((id) => {
    let collapsed;
    let mentionCount;
    let muted;
    let num;
    id = id.id;
    items = undefined;
    let closure_1;
    categoryRecord = categoryRecord.getCategoryRecord(id);
    if (null == categoryRecord) {
      return null;
    } else {
      let tmp8 = obj3;
      items = obj3[id];
      if (items == null) {
        items = [];
      }
      let tmp5 = items2;
      closure_1 = null;
      const obj = {
        isMuted: channelMuted.isChannelMuted(closure_1_20, id),
        isCollapsed: items2.isCollapsed(id),
        record: categoryRecord,
        id,
        position: num,
        getChannelRecords() {
            return items;
          },
        getShownChannelIds() {
            return items.map((id) => id.id);
          },
        getShownChannelAndThreadIds() {
            return items.map((id) => id.id);
          },
        isEmpty() {
            return 0 === items.length;
          }
      };
      channelMuted.isChannelMuted(closure_1_20, id);
      let tmp7 = items[id];
      num = undefined;
      if (tmp7 != null) {
        num = tmp7.order;
      }
      if (num == null) {
        num = 0;
      }
      Object.defineProperty(obj, "channelList", {
        get: function() {
            let closure_129_1;
            let closure_129_2;
            let thread;
            if (null == closure_1) {
              const self = this;
              ({ isCollapsed: closure_129_1, isMuted: closure_129_2 } = this);
              const arr = closure_1(_undefined[24])(items);
              const mapped = arr.map((isPrivate) => {
                let obj5;
                let tmp10Result;
                if (!isPrivate.isPrivate()) {
                  if (!closure_3_14.can(constants.VIEW_CHANNEL, isPrivate)) {
                    return null;
                  }
                }
                let tmp4 = null != thread;
                if (tmp4) {
                  tmp4 = obj.id === isPrivate.id || closure_2_4 === isPrivate.id;
                  const tmp5 = obj.id === isPrivate.id || closure_2_4 === isPrivate.id;
                }
                const tmp7 = null != thread && thread.isThread() && thread.parent_id === isPrivate.id;
                if (!tmp4) {
                  if (!tmp7) {
                    let activeJoinedUnreadThreadsForParent;
                    let isMutedResult;
                    const tmp8 = closure_1_1;
                    if (tmp8) {
                      activeJoinedUnreadThreadsForParent = closure_3_6.getActiveJoinedUnreadThreadsForParent(isPrivate.guild_id, isPrivate.id);
                    }
                    if (activeJoinedUnreadThreadsForParent == null) {
                      activeJoinedUnreadThreadsForParent = {};
                    }
                    obj3 = items(_undefined[21]);
                    const threadIds = obj3.computeThreadIds(isPrivate, activeJoinedUnreadThreadsForParent, obj, closure_2_4, closure_2_2);
                    const isCollapsedResult = collapsed.isCollapsed(isPrivate.id);
                    const tmp10 = items;
                    const tmp13 = closure_2_2;
                    if (isPrivate.isThread()) {
                      isMutedResult = muted.isMuted(isPrivate.id);
                    } else {
                      isMutedResult = channelMuted.isChannelMuted(isPrivate.guild_id, isPrivate.id);
                    }
                    const obj2 = { id: isPrivate.id, record: isPrivate, category: self, position: closure_2_0[isPrivate.id].order, threadIds, threadCount: obj5.size(threadIds), isCollapsed: isCollapsedResult, isMuted: isMutedResult, isFirstVoiceChannel: false, subtitle: tmp10Result.computeSubtitle(isPrivate, isCollapsedResult, false) };
                    obj5 = closure_1(_undefined[24]);
                    tmp10Result = tmp10(_undefined[21]);
                    const tmp28 = closure_1;
                    if (!tmp4) {
                      if (!tmp7) {
                        const tmp28Result = tmp28(_undefined[24]);
                        if (tmp28Result.isEmpty(activeJoinedUnreadThreadsForParent)) {
                          const obj8 = mentionCount;
                          if (mentionCount.getMentionCount(isPrivate.id) <= 0) {
                            if (tmp13) {
                              if (isMutedResult) {
                                return null;
                              }
                            }
                            const tmp29 = closure_1_1;
                            if (tmp29) {
                              if (!isMutedResult) {
                                const tmp30 = closure_1_2;
                                if (!tmp30) {
                                  if (!closure_3_10(isPrivate.type)) {
                                    if (found1(isPrivate.type)) {
                                      if (false === obj8.hasUnread(isPrivate.id)) {
                                        return null;
                                      }
                                    }
                                  }
                                }
                              }
                              return null;
                            }
                            return obj2;
                          }
                        }
                      }
                    }
                    return obj2;
                  }
                }
                activeJoinedUnreadThreadsForParent = closure_3_6.getActiveJoinedRelevantThreadsForParent(isPrivate.guild_id, isPrivate.id);
              });
              let tmp4 = items;
              const found = mapped.filter(items(_undefined[26]).isNotNullish);
              const iter = found.sortBy(f140577);
              closure_1 = iter.value();
            }
            return closure_1;
          },
        set: undefined
      });
      return obj;
    }
  });
  found1 = mapped.filter((item) => null != item);
  let num = 0;
  let items1 = [obj4, ...found1];
  for (const item10095 of items1) {
    let tmp12 = num;
    let sum = num + 1;
    num = sum;
    item10095.position = sum;
    let channelList = item10095.channelList;
    for (const item10103 of channelList) {
      let sum1 = num + 1;
      num = sum1;
      item10103.position = sum1;
      continue;
    }
    continue;
  }
  closure_10 = {
    isEmpty() {
      return true;
    },
    getRows() {
      return [];
    },
    getRow() {
      return null;
    }
  };
  items2 = [];
  if (flag) {
    items2.push(constants.FAVORITES_SUGGESTIONS);
  }
  ChannelStore = {
    isEmpty() {
      return 0 === items2.length;
    },
    getRows() {
      return items2;
    },
    getRow(arg0) {
      let tmp = items2[arg0];
      if (tmp == null) {
        tmp = null;
      }
      return tmp;
    }
  };
  return {
    id,
    hideMutedChannels: isGuildCollapsedResult,
    favoritesSectionNumber: 1,
    recentsSectionNumber: 2,
    voiceChannelsSectionNumber: -999,
    getSections() {
      let length;
      items = [];
      items[ChannelListState.SECTION_INDEX_CHANNEL_NOTICES] = items2.length;
      let num = 0;
      items[ChannelListState.SECTION_INDEX_GUILD_ACTIONS] = 0;
      items[ChannelListState.SECTION_INDEX_FAVORITES] = 0;
      items[ChannelListState.SECTION_INDEX_RECENTS] = 0;
      items[ChannelListState.SECTION_INDEX_UNCATEGORIZED_CHANNELS] = obj4.channelList.length;
      if (0 < found1.length) {
        do {
          let _Math = Math;
          let sum = ChannelListState.SECTION_INDEX_FIRST_NAMED_CATEGORY + num;
          items[sum] = Math.max(1, found1[num].channelList.length);
          num = num + 1;
          length = found1.length;
        } while (num < length);
      }
      return items;
    },
    isPlaceholderRow(arg0, arg1) {
      let tmp3 = arg0 < ChannelListState.SECTION_INDEX_FIRST_NAMED_CATEGORY;
      if (!tmp3) {
        tmp3 = 0 !== arg1;
      }
      const tmp5 = !tmp3 && 0 === found1[arg0 - ChannelListState.SECTION_INDEX_FIRST_NAMED_CATEGORY].channelList.length;
      return tmp5;
    },
    getCategoryFromSection(arg0) {
      let tmp4;
      if (arg0 === ChannelListState.SECTION_INDEX_UNCATEGORIZED_CHANNELS) {
        tmp4 = obj4;
      } else {
        tmp4 = found1[arg0 - ChannelListState.SECTION_INDEX_FIRST_NAMED_CATEGORY];
      }
      return tmp4;
    },
    getNamedCategoryFromSection(arg0) {
      return found1[arg0 - ChannelListState.SECTION_INDEX_FIRST_NAMED_CATEGORY];
    },
    getChannelFromSectionRow(arg0, arg1) {
      const categoryFromSection = this.getCategoryFromSection(arg0);
      let tmp2 = null;
      if (null != categoryFromSection) {
        tmp2 = null;
        if (null != categoryFromSection.channelList[arg1]) {
          tmp2 = { category: categoryFromSection, channel: categoryFromSection.channelList[arg1] };
          const obj = { category: categoryFromSection, channel: categoryFromSection.channelList[arg1] };
        }
      }
      return tmp2;
    },
    getGuildActionSection() {
      return closure_10;
    },
    getChannelNoticeSection() {
      return closure_12;
    },
    getFirstVoiceChannel() {
      return null;
    },
    getSectionRowsFromChannel(arg0) {
      if (null == arg0) {
        return [];
      } else {
        let num2;
        items = [];
        const items1 = [];
        items2 = [];
        const items3 = [obj4];
        HermesBuiltin.arraySpread(items3, found1, 1);
        for (let num2 = 0; num2 < items3.length; num2 = num2 + 1) {
          let num;
          let tmp2 = items3[num2];
          let tmp4 = null;
          if (0 < num2) {
            tmp4 = found1[num2 - 1];
          }
          let hasItem = null != tmp4;
          if (hasItem) {
            hasItem = set.has(tmp4.id);
          }
          let sum = num2 + ChannelListState.SECTION_INDEX_UNCATEGORIZED_CHANNELS;
          for (let num = 0; num < tmp2.channelList.length; num = num + 1) {
            let tmp11 = tmp2.channelList[num];
            if (tmp11.id !== arg0) {
              let threadIds = tmp11.threadIds;
              let index = threadIds.indexOf(arg0);
              if (index >= 0) {
                let obj2 = { section: sum, row: num, threadOffset: index };
                let arr2 = items1.push(obj2);
              }
            } else {
              let arr = items;
              if (hasItem) {
                arr = items2;
              }
              let obj = { section: sum, row: num };
              let arr3 = arr.push(obj);
            }
          }
        }
        const items4 = [];
        HermesBuiltin.arraySpread(items4, items2, HermesBuiltin.arraySpread(items4, items1, HermesBuiltin.arraySpread(items4, items, 0)));
        return items4;
      }
    },
    forEachShownChannel(fn) {
      items = [obj4, ...found1];
      const iter = items[Symbol.iterator]();
      while (iter !== undefined) {
        let channelList = iter.next().channelList;
        for (const item10019 of channelList) {
          let tmp3 = fn(item10019.record);
          let threadIds = item10019.threadIds;
          for (const item10027 of threadIds) {
            let channel = ChannelStore.getChannel(item10027);
            if (null != channel) {
              let tmp10 = fn(tmp8);
            }
            continue;
          }
          continue;
        }
        continue;
      }
    },
    forEachChannel(fn) {
      items = [obj4, ...found1];
      for (const item10011 of items) {
        let channelRecords = item10011.getChannelRecords();
        for (const item10018 of channelRecords) {
          let tmp4 = fn(item10018);
          continue;
        }
        continue;
      }
    },
    getSlicedChannels(arg0) {
      items = [[], arg0, []];
      return items;
    },
    getChannels() {
      return [];
    }
  };
}
({ THREAD_CHANNEL_TYPES: metroImportAll, isGuildReadableType: c9, isVoiceChannel: c10 } = ChannelRecord);
let ChannelStore = ChannelStore_mod;
let closure_19 = createFavoritesGuildChannelRecord.createFavoritesGuildChannelRecord;
({ FAVORITES_RAW_GUILD_ID: closure_20, MAX_FAVORITE_CHANNELS: closure_21 } = FavoritesConstants);
const constants = GuildSidebarConstants.ChannelListChannelNoticeRow;
const Permissions = Constants.Permissions;
let items = [EmbeddedActivitiesStore, FavoriteStore, GatewayConnectionStore, GuildStore, GuildScheduledEventStore, ActiveJoinedThreadsStore, JoinedThreadsStore, CategoryCollapseStore, ChannelStore, PermissionStore, ReadStateStore, SelectedChannelStore, UserGuildSettingsStore];
const result = size.fileFinishedImporting("modules/favorites/FavoritesGuildChannelList.tsx");

export function useFavoritesGuildChannelList(arg0) {
  let _undefined;
  let _undefined2;
  let c1;
  let obj2;
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.withSuggestionsNotice;
  if (flag === undefined) {
    flag = false;
  }
  c1 = undefined;
  let tmp = _slicedToArray(react.useState(() => {
    const obj = { withSuggestionsNotice: flag };
    return computeFavoritesState(undefined, obj);
  }), 2);
  [obj2, c1] = tmp;
  const isConnectedResult = GatewayConnectionStore.isConnected();
  dependencyMap = isConnectedResult;
  items = [flag];
  const effect = react.useEffect(() => {
    let obj = { withSuggestionsNotice };
    _undefined(computeFavoritesState(undefined, obj));
    const obj2 = _undefined(_undefined2[24]);
    withSuggestionsNotice = obj2.throttle(function recompute() {
      const obj = { withSuggestionsNotice };
      _undefined(computeFavoritesState(undefined, obj));
    }, 100);
    let item = items.forEach((addChangeListener) => addChangeListener.addChangeListener(withSuggestionsNotice));
    return () => {
      withSuggestionsNotice.cancel();
      const item = items.forEach((removeChangeListener) => removeChangeListener.removeChangeListener(withSuggestionsNotice));
    };
  }, items);
  const items1 = [isConnectedResult];
  const effect1 = react.useEffect(() => {
    const tmp = c2;
    if (tmp) {
      const obj = { limit, includeLoading: false };
      const arr = getMissingFavoriteThreadIds(obj);
      if (0 === arr.length) {
        const resolved = Promise.resolve();
      } else {
        const obj2 = LazyLoadedThreadManagerDefault;
        const threadsBulk = obj2.loadThreadsBulk(arr);
      }
    }
  }, items1);
  let c0;
  let flag2 = false;
  const tmp5 = getMissingFavoriteThreadIds({ limit: 1, includeLoading: true }).length > 0;
  if (obj2.getSections().length <= flag(9994).SECTION_INDEX_FIRST_NAMED_CATEGORY) {
    c0 = false;
    obj2.forEachShownChannel(() => {
      c0 = true;
    });
    flag2 = !c0;
  }
  return { guildChannels: obj2, shouldShowEmptyState: flag2 && !tmp5, hasNoChannels: flag2 };
}
export { computeFavoritesState };
