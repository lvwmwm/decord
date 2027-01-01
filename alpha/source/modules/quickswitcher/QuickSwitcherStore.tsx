// Module ID: 9225
// Function ID: 9226
// Name: QuickSwitcherStore
// Dependencies: [7989, 5552, 6999, 6330, 1194, 502, 8479, 5250, 8450, 5329, 5311, 5262, 5330, 5577, 5302, 5768, 6266, 1071, 5256, 9226, 12, 9238, 6270, 9239, 1114, 9240, 1258, 8481, 510, 504, 572, 2]

// Module 9225 (QuickSwitcherStore)
import _modDef12 from "module_12" /* 12 */;
import get_initializedDefault from "get initialized" /* 504 */;
import Storage2 from "Storage" /* 510 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl8 from "intl" /* 1114 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import GuildChannelStore2 from "GuildChannelStore" /* 5329 */;
import DraftStore2 from "DraftStore" /* 8450 */;
import SidebarActionTypes from "SidebarActionTypes" /* 8481 */;
import _mod9226 from "module_9226" /* 9226 */;
import createAutocompleterResultForChannelIdDefault from "createAutocompleterResultForChannelId" /* 9238 */;
import ReadStateUtils from "ReadStateUtils" /* 9240 */;
import ConjurePagesStore from "ConjurePagesStore" /* 7989 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import GameAutocompleteStore from "GameAutocompleteStore" /* 6999 */;
import ActiveJoinedThreadsStore from "ActiveJoinedThreadsStore" /* 6330 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelSectionStore from "ChannelSectionStore" /* 8479 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6266 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const _modDef9226 = _mod9226;
const DraftStore = DraftStore2;
const GuildChannelStore = GuildChannelStore2;
let _null, importDefault, recentlyEditedDrafts, set;

let closure_23;
let closure_24;
const f98623 = () => {
  if (null != _null) {
    _null.search(_null.query);
  }
};
function handleConnectionOpen() {
  let tmp = GuildStore.getGuildCount() >= 3;
  if (!tmp) {
    const obj = _modDef12;
    tmp = obj.size(ChannelStore.getMutablePrivateChannels()) >= 20;
  }
  closure_29 = tmp;
  let closure_34 = [];
}
function generateResultFromId(id) {
  const tmp2 = createAutocompleterResultForChannelIdDefault(id);
  if (null == tmp2) {
    return null;
  } else {
    const tmp3 = queryMode === _mod9226.AutocompleterResultTypes.USER || queryMode === _mod9226.AutocompleterResultTypes.USER_GLOBAL;
    if (tmp3) {
      if (tmp2.type !== _mod9226.AutocompleterResultTypes.USER) {
        return null;
      }
    } else if (null != queryMode) {
      if (queryMode !== tmp2.type) {
        return null;
      }
    }
    return tmp2;
  }
}
function generateInitialResults() {
  let ChannelMessage;
  let channelId;
  let closure_1;
  let result;
  function getDrafts(arg0) {
    let closure_0 = arg0;
    const items = [];
    recentlyEditedDrafts = recentlyEditedDrafts.getRecentlyEditedDrafts(ChannelMessage.ChannelMessage);
    const item = recentlyEditedDrafts.forEach((channelId) => {
      channelId = channelId.channelId;
      if (!closure_0(channelId)) {
        const tmp3 = items(set[21])(channelId);
        let tmp5 = null;
        if (null != tmp3) {
          const tmp8 = queryMode === channelId1(set[19]).AutocompleterResultTypes.USER || queryMode === channelId1(set[19]).AutocompleterResultTypes.USER_GLOBAL;
          if (tmp8) {
            tmp5 = tmp3;
            if (tmp3.type !== channelId1(set[19]).AutocompleterResultTypes.USER) {
              tmp5 = null;
            }
          } else {
            tmp5 = tmp3;
            if (null != queryMode) {
              tmp5 = tmp3;
              if (queryMode !== tmp3.type) {
                tmp5 = null;
              }
            }
          }
        }
        if (null != tmp5) {
          const obj = { record: tmp5, channelId };
          items.push(obj);
        }
      }
    });
    return items;
  }
  let obj = SelectedGuildStore;
  const guildId = SelectedGuildStore.getGuildId();
  const channelId1 = SelectedChannelStore.getChannelId();
  let tmp3 = queryMode;
  let tmp4 = channelId1;
  let tmp5 = set;
  const obj2 = SelectedChannelStore;
  if (channelId1(set[19]).AutocompleterResultTypes.USER_GLOBAL !== queryMode) {
    if (tmp4(tmp5[19]).AutocompleterResultTypes.USER !== tmp3) {
      if (tmp4(tmp5[19]).AutocompleterResultTypes.APPLICATION === tmp3) {
        const obj8 = require("AutocompleteUtils");
        return obj8.queryApplications({ query: "", limit: 100, fuzzy: true });
      } else if (tmp4(tmp5[19]).AutocompleterResultTypes.GAME_PROFILE === tmp3) {
        return [];
      } else if (tmp4(tmp5[19]).AutocompleterResultTypes.GUILD === tmp3) {
        const obj7 = require("AutocompleteUtils");
        return obj7.queryGuilds({ query: "", limit: 100, fuzzy: true });
      } else if (tmp4(tmp5[19]).AutocompleterResultTypes.TEXT_CHANNEL === tmp3) {
        const obj4 = { query: "", guildId: obj.getGuildId(), limit: 100, fuzzy: true, allowEmptyQueries: true };
        const queryChannels2 = require("AutocompleteUtils").queryChannels;
        require("AutocompleteUtils");
        return queryChannels2(obj4);
      } else if (tmp4(tmp5[19]).AutocompleterResultTypes.VOICE_CHANNEL === tmp3) {
        const obj5 = {
          query: "",
          guildId: obj.getGuildId(),
          limit: 100,
          fuzzy: true,
          filter() {
                  return true;
                },
          type: GUILD_VOCAL_CHANNELS_KEY,
          allowEmptyQueries: true
        };
        const queryChannels = require("AutocompleteUtils").queryChannels;
        require("AutocompleteUtils");
        return queryChannels(obj5);
      } else {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set();
        const shownProjectId = ConjurePagesStore.getShownProjectId();
        let channelId2 = null;
        if (null == shownProjectId) {
          channelId2 = obj2.getChannelId();
        }
        let currentSidebarChannelId = null;
        if (null != channelId2) {
          let tmp8 = ChannelSectionStore;
          currentSidebarChannelId = ChannelSectionStore.getCurrentSidebarChannelId(channelId2);
        }
        let items = [];
        let tmp9 = recentHistory;
        let num4 = 0;
        if (0 < recentHistory.length) {
          do {
            let autocompleterResultForConjureProjectId;
            let tmp11 = recentHistory[num4];
            let tmp12 = num4;
            if ("conjure_project" === tmp11.type) {
              if (tmp11.id !== shownProjectId) {
                let obj3 = channelId1(set[23]);
                autocompleterResultForConjureProjectId = obj3.createAutocompleterResultForConjureProjectId(tmp11.id);
              }
              if (null != autocompleterResultForConjureProjectId) {
                let arr = items.push(autocompleterResultForConjureProjectId);
                if (set.size < 3) {
                  let id;
                  let add = set.add;
                  if ("conjure_project" === tmp11.type) {
                    let _HermesInternal = HermesInternal;
                    id = "conjure_project:" + tmp11.id;
                  } else {
                    id = tmp11.id;
                  }
                  let addResult = add(id);
                }
              }
            } else if (tmp11.id !== channelId2) {
              if (tmp11.id !== currentSidebarChannelId) {
                let tmp51 = generateResultFromId(tmp11.id);
                autocompleterResultForConjureProjectId = tmp51;
                if (null != tmp51) {
                  if (tmp51.type === channelId1(set[19]).AutocompleterResultTypes.TEXT_CHANNEL) {
                    let tmp14 = PermissionStore;
                    autocompleterResultForConjureProjectId = tmp51;
                  } else {
                    autocompleterResultForConjureProjectId = tmp51;
                  }
                }
              }
            }
            num4 = num4 + 1;
          } while (num4 < recentHistory.length);
        }
        const items1 = [];
        const arr3 = getDrafts((arg0) => {
          const hasItem = arg0 === channelId1 || set.has(arg0);
          return hasItem;
        });
        if (arr3.length > 0) {
          const push2 = items1.push;
          const createHeaderResult2 = channelId1(set[19]).createHeaderResult;
          const intl2 = channelId1(set[24]).intl;
          push2(createHeaderResult2(intl2.string(channelId1(set[24]).t["4B63jZ"])));
          for (const item10072 of arr3) {
            let addResult1 = set.add(item10072.channelId);
            let arr2 = items1.push(item10072.record);
            continue;
          }
        }
        const mentionChannelIds = ReadStateStore.getMentionChannelIds();
        const found = mentionChannelIds.filter((item) => {
          const tmp = item !== channelId1 && !set.has(item);
          return tmp;
        });
        const items2 = [];
        let diff = found.length - 1;
        if (0 <= diff) {
          do {
            let tmp26 = found[diff];
            if (null != tmp26) {
              let tmp29 = generateResultFromId(tmp26);
              if (null != tmp29) {
                let obj6 = { channelId: tmp26, result: tmp29 };
                let arr4 = items2.push(obj6);
              }
            }
            diff = diff - 1;
          } while (0 <= diff);
        }
        if (items2.length > 0) {
          const push3 = items1.push;
          const createHeaderResult3 = channelId1(set[19]).createHeaderResult;
          const intl3 = channelId1(set[24]).intl;
          push3(createHeaderResult3(intl3.string(channelId1(set[24]).t["61Df13"])));
          for (const item10099 of items2) {
            ({ result, channelId } = item10099);
            let addResult2 = set.add(result.record.id);
            let addResult3 = set.add(channelId);
            let arr5 = items1.push(result);
            continue;
          }
        }
        let combined = items1;
        if (null != guildId) {
          const selectableChannelIds = GuildChannelStore.getSelectableChannelIds(guildId);
          const found1 = selectableChannelIds.filter((item) => {
            const channel = ChannelStore.getChannel(item);
            let hasItem = null == channel || item === channelId1 || set.has(item) || UserGuildSettingsStore.isChannelMuted(channel.guild_id, item);
            if (!hasItem) {
              hasItem = null != channel.parent_id && UserGuildSettingsStore.isChannelMuted(channel.guild_id, channel.parent_id);
              const isChannelMutedResult = null != channel.parent_id && UserGuildSettingsStore.isChannelMuted(channel.guild_id, channel.parent_id);
            }
            let hasImportantUnread = !hasItem;
            if (hasImportantUnread) {
              const obj = ReadStateUtils;
              hasImportantUnread = obj.getHasImportantUnread(channel);
            }
            return hasImportantUnread;
          });
          const mapped = found1.map((item) => {
            const tmp2 = closure_1(set[21])(item);
            let tmp3 = null;
            if (null != tmp2) {
              const tmp6 = queryMode === channelId1(set[19]).AutocompleterResultTypes.USER || queryMode === channelId1(set[19]).AutocompleterResultTypes.USER_GLOBAL;
              if (tmp6) {
                tmp3 = tmp2;
                if (tmp2.type !== channelId1(set[19]).AutocompleterResultTypes.USER) {
                  tmp3 = null;
                }
              } else {
                tmp3 = tmp2;
                if (null != queryMode) {
                  tmp3 = tmp2;
                  if (queryMode !== tmp2.type) {
                    tmp3 = null;
                  }
                }
              }
            }
            return tmp3;
          });
          const found2 = mapped.filter(channelId1(set[26]).isNotNullish);
          const _Object = Object;
          const values = Object.values(ActiveJoinedThreadsStore.getActiveJoinedUnreadThreadsForGuild(guildId));
          let item = values.forEach((item) => {
            for (const key10004 in item) {
              let tmp14 = createAutocompleterResultForChannelIdDefault(key10004);
              let tmp5 = null;
              if (null != tmp14) {
                let tmp2 = require;
                let tmp = queryMode;
                let tmp3 = queryMode === _mod9226.AutocompleterResultTypes.USER || tmp === tmp2(9226).AutocompleterResultTypes.USER_GLOBAL;
                if (tmp3) {
                  tmp5 = tmp14;
                  if (tmp14.type !== tmp2(9226).AutocompleterResultTypes.USER) {
                    tmp5 = null;
                  }
                } else {
                  tmp5 = tmp14;
                  if (null != queryMode) {
                    tmp5 = tmp14;
                    if (queryMode !== tmp14.type) {
                      tmp5 = null;
                    }
                  }
                }
              }
              let hasItem = null == tmp5;
              if (!hasItem) {
                hasItem = set.has(tmp5.record.id);
              }
              if (hasItem) {
                continue;
              } else {
                let arr = found2.push(tmp5);
                continue;
              }
              continue;
            }
          });
          combined = items1;
          if (found2.length > 0) {
            const push = items1.push;
            const createHeaderResult = channelId1(set[19]).createHeaderResult;
            const intl = tmp65(tmp66[24]).intl;
            push(createHeaderResult(intl.string(channelId1(set[24]).t.ieCAhD)));
            combined = items1.concat(found2);
          }
        }
        let num5 = 7;
        if (combined.length > 0) {
          num5 = 3;
        }
        if (items.length > num5) {
          items.splice(num5);
        }
        let tmp38 = combined;
        if (items.length > 0) {
          const createHeaderResult4 = channelId1(set[19]).createHeaderResult;
          const intl4 = channelId1(set[24]).intl;
          const items3 = [createHeaderResult4(intl4.string(channelId1(set[24]).t["80lOZ1"]))];
          HermesBuiltin.arraySpread(items3, items, 1);
          const items4 = [];
          HermesBuiltin.arraySpread(items4, combined, HermesBuiltin.arraySpread(items4, items3, 0));
          tmp38 = items4;
        }
        return tmp38;
      }
    }
  }
  importDefault = AuthenticationStore.getId();
  const obj9 = require("AutocompleteUtils");
  const recentlyTalked = obj9.getRecentlyTalked(channelId1, 100);
  return recentlyTalked.filter((record) => record.record.id !== closure_1);
}
function handleQuickSwitcherShow(type) {
  let query;
  ({ query, queryMode } = type);
  c37 = "QUICKSWITCHER_SHOW" === type.type && true === type.isTabPicker;
  const tmp = "QUICKSWITCHER_SHOW" === type.type && true === type.isTabPicker;
  const trimmed = query.trim();
  const guildId = SelectedGuildStore.getGuildId();
  const items = ["user:" + AuthenticationStore.getId()];
  set = new Set(items);
  if (null != guildId) {
    const _HermesInternal = HermesInternal;
    set.add("guild:" + guildId);
  }
  let tmp122 = _null;
  if (_null == null) {
    const items1 = [, , , , , , , ];
    const tmp12 = _modDef9226;
    items1[0] = _mod9226.AutocompleterResultTypes.USER;
    items1[1] = _mod9226.AutocompleterResultTypes.GROUP_DM;
    items1[2] = _mod9226.AutocompleterResultTypes.TEXT_CHANNEL;
    items1[3] = _mod9226.AutocompleterResultTypes.GUILD;
    items1[4] = _mod9226.AutocompleterResultTypes.APPLICATION;
    items1[5] = _mod9226.AutocompleterResultTypes.GAME_PROFILE;
    items1[6] = _mod9226.AutocompleterResultTypes.LINK;
    items1[7] = _mod9226.AutocompleterResultTypes.IN_APP_NAVIGATION;
    let num = 5;
    if (null != queryMode) {
      num = 100;
    }
    const self = this;
    const self2 = this;
    const obj = { frecencyBoosters: true, blacklist: set, allowSnowflake: true };
    tmp122 = new tmp12(tmp13, items1, num, obj, 100);
  }
  _null = tmp122;
  c32 = null;
  let c33 = trimmed.length;
  _null.search(trimmed);
}
function handleConjureProjectRemoved(projectId) {
  projectId = projectId.projectId;
  length = recentHistory.length;
  recentHistory = recentHistory.filter((type) => !("conjure_project" === type.type && type.id === projectId));
  if (null != c3) {
    const tmp = globalThis;
    const _queueMicrotask = queueMicrotask;
    queueMicrotask(f98623);
  }
  if (recentHistory.length === length) {
    return false;
  }
}
function handleConjureProjectsUpdated() {
  if (null != c3) {
    const _queueMicrotask = queueMicrotask;
    queueMicrotask(f98623);
  }
  return false;
}
function handleUserSearchUpdate(arr, str) {
  str = str.trim();
  if ("" === str.trim()) {
    arr = generateInitialResults();
  }
  let flag = false;
  if (arr.length === length.length) {
    let num2 = 0;
    flag = true;
    if (0 < arr.length) {
      flag = false;
      while (arr[num2].record.id === tmp3[num2].record.id) {
        flag = false;
        if (tmp4.type !== tmp5.type) {
          break;
        } else {
          let sum = num2 + 1;
          num2 = sum;
          flag = true;
          if (sum >= arr.length) {
            break;
          }
        }
      }
    }
  }
  if (!flag) {
    let formatToPlainStringResult;
    length = arr;
    if (_mod9226.AutocompleterResultTypes.USER_GLOBAL !== queryMode) {
      if (_mod9226.AutocompleterResultTypes.USER !== queryMode) {
        let items;
        if (_mod9226.AutocompleterResultTypes.TEXT_CHANNEL === queryMode) {
          const unshift5 = arr.unshift;
          const createHeaderResult5 = _mod9226.createHeaderResult;
          const intl5 = tmp9(1114).intl;
          unshift5(createHeaderResult5(intl5.string(intl8.t.W26k4V)));
          items = arr;
        } else if (_mod9226.AutocompleterResultTypes.VOICE_CHANNEL === queryMode) {
          const unshift4 = arr.unshift;
          const createHeaderResult4 = _mod9226.createHeaderResult;
          const intl4 = tmp9(1114).intl;
          unshift4(createHeaderResult4(intl4.string(intl8.t.zUoI5C)));
          items = arr;
        } else if (_mod9226.AutocompleterResultTypes.GUILD === queryMode) {
          const unshift3 = arr.unshift;
          const createHeaderResult3 = _mod9226.createHeaderResult;
          const intl3 = tmp9(1114).intl;
          unshift3(createHeaderResult3(intl3.string(intl8.t.olADPs)));
          items = arr;
        } else if (_mod9226.AutocompleterResultTypes.APPLICATION === queryMode) {
          const unshift2 = arr.unshift;
          const createHeaderResult2 = _mod9226.createHeaderResult;
          const intl2 = tmp9(1114).intl;
          unshift2(createHeaderResult2(intl2.string(intl8.t.VwK1ld)));
          items = arr;
        } else if (_mod9226.AutocompleterResultTypes.GAME_PROFILE === queryMode) {
          const unshift = arr.unshift;
          const createHeaderResult = _mod9226.createHeaderResult;
          const intl = tmp9(1114).intl;
          unshift(createHeaderResult(intl.string(intl8.t.gEp2SG)));
          items = arr;
        } else {
          const found = arr.filter((type) => type.type === _mod9226.AutocompleterResultTypes.GAME_PROFILE);
          const substr = found.slice(0, 3);
          items = [];
          HermesBuiltin.arraySpread(items, substr, HermesBuiltin.arraySpread(items, arr.filter((type) => type.type !== _mod9226.AutocompleterResultTypes.GAME_PROFILE), 0));
          arr = items;
        }
      }
      if (str !== c32) {
        c32 = str;
        const _Math = Math;
        c33 = Math.max(str.length, c33);
        const tmp9Result12 = _mod9226;
        selectedIndex = tmp9Result12.findNextSelectedResult(tmp9(9226).FindResultDirections.DOWN, -1, arr);
      } else {
        const tmp38 = null != tmp36 && tmp36.type === tmp9(9226).AutocompleterResultTypes.HEADER;
        if (tmp38) {
          const tmp9Result13 = _mod9226;
          selectedIndex = tmp9Result13.findNextSelectedResult(tmp9(9226).FindResultDirections.DOWN, selectedIndex, arr);
        }
      }
      quickSwitcherStoreClass.emitChange();
    }
    let guild = null;
    if (queryMode !== _mod9226.AutocompleterResultTypes.USER_GLOBAL) {
      guild = GuildStore.getGuild(SelectedGuildStore.getGuildId());
    }
    const unshift6 = arr.unshift;
    const createHeaderResult6 = _mod9226.createHeaderResult;
    if (null != guild) {
      const intl7 = tmp9(1114).intl;
      const obj = { name: guild.name };
      formatToPlainStringResult = intl7.formatToPlainString(tmp9(1114).t.FREzQs, obj);
    } else {
      const intl6 = tmp9(1114).intl;
      formatToPlainStringResult = intl6.string(tmp9(1114).t.XFYW1o);
    }
    unshift6(createHeaderResult6(formatToPlainStringResult));
    items = arr;
  }
}
function handleQuickSwitcherHide() {
  c37 = false;
  c32 = null;
  let c33 = 0;
  let closure_34 = [];
  if (null != _null) {
    _null.destroy();
    _null = null;
  }
}
function handleGameAutocompleteSettled() {
  if (null == _null) {
    return false;
  } else {
    _null.refreshGameProfiles();
  }
}
const DraftType = DraftStore2.DraftType;
const GUILD_VOCAL_CHANNELS_KEY = GuildChannelStore2.GUILD_VOCAL_CHANNELS_KEY;
({ CHANNEL_NOTICE_SHOW_DELAY: closure_23, Permissions: closure_24 } = Constants);
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const seenQSTutorial = "seenQSTutorial";
let selectedIndex = 0;
const seenTutorial = false;
let closure_29 = false;
const queryMode = null;
let results = [];
let c32 = null;
const maxQueryLength = 0;
let length = [];
let channelHistory = [];
let recentHistory = [];
let c37 = false;
let c38 = null;
const PersistedStore = get_initializedDefault.PersistedStore;
class QuickSwitcherStoreClass extends PersistedStore {
  initialize(channelHistory) {
    this.waitFor(ActiveJoinedThreadsStore, AuthenticationStore, ChannelSectionStore, ChannelStore, ConjurePagesStore, ConjureProjectStore, DraftStore, GameAutocompleteStore, GuildChannelStore, GuildMemberStore, GuildStore, PermissionStore, ReadStateStore, SelectedChannelStore, SelectedGuildStore, ThemeStore, UserGuildSettingsStore);
    const items = [ThemeStore];
    this.syncWith(items, () => true);
    const Storage = Storage2.Storage;
    let c28 = Storage.get(seenQSTutorial) || false;
    channelHistory = undefined;
    Storage.get(seenQSTutorial) || false;
    if (channelHistory != null) {
      channelHistory = channelHistory.channelHistory;
    }
    if (channelHistory == null) {
      channelHistory = [];
    }
    recentHistory = undefined;
    if (channelHistory != null) {
      recentHistory = channelHistory.recentHistory;
    }
    if (recentHistory == null) {
      recentHistory = channelHistory.map((id) => ({ type: "channel", id }));
    }
  }
  getState() {
    return { channelHistory, recentHistory };
  }
  isOpen() {
    return null != c3;
  }
  isTabPicker() {
    return null != c3 && c37;
  }
  getResultTotals(GROUP_DM) {
    let num = 0;
    if (null != _null) {
      let reduced;
      if (null == GROUP_DM) {
        results = _null.results;
        reduced = results.reduce((acc, type) => {
          let sum = acc;
          if (type.type !== GROUP_DM(dependencyMap[19]).AutocompleterResultTypes.HEADER) {
            sum = acc + 1;
          }
          return sum;
        }, 0);
      } else {
        const results1 = _null.results;
        reduced = results1.reduce((acc, type) => {
          let sum = acc;
          if (type.type === GROUP_DM) {
            sum = acc + 1;
          }
          return sum;
        }, 0);
      }
      num = reduced;
    }
    return num;
  }
  channelNoticePredicate(arg0, arg1) {
    const tmp = closure_29 && Date.now() - arg1 >= sidebars;
    return tmp;
  }
  getFrequentGuilds() {
    let queryGuildsResult = null;
    if (null != _null) {
      queryGuildsResult = _null.queryGuilds("", 100);
    }
    return queryGuildsResult;
  }
  getFrequentGuildsLength() {
    let num = 0;
    if (null != _null) {
      num = _null.queryGuilds("", 100).length;
    }
    return num;
  }
  getChannelHistory() {
    return channelHistory;
  }
  getProps() {
    let str;
    const obj = { theme: ThemeStore.theme, query: str, queryMode, results, selectedIndex, seenTutorial, maxQueryLength };
    str = "";
    if (null != _null) {
      str = _null.query;
    }
    return obj;
  }
}
const prototype = QuickSwitcherStoreClass.prototype;
QuickSwitcherStoreClass.displayName = "QuickSwitcherStore";
QuickSwitcherStoreClass.persistKey = "QuickSwitcherStore";
let items = [
  (channelHistory) => {
    channelHistory = undefined;
    if (channelHistory != null) {
      channelHistory = channelHistory.channelHistory;
    }
    if (channelHistory == null) {
      channelHistory = [];
    }
    const obj = { channelHistory, recentHistory };
    recentHistory = undefined;
    if (channelHistory != null) {
      recentHistory = channelHistory.recentHistory;
    }
    if (recentHistory == null) {
      recentHistory = channelHistory.map((id) => ({ type: "channel", id }));
    }
    return obj;
  }
];
QuickSwitcherStoreClass.migrations = items;
let obj = {
  CONNECTION_OPEN: handleConnectionOpen,
  CONNECTION_OPEN_SUPPLEMENTAL: handleConnectionOpen,
  QUICKSWITCHER_SHOW: handleQuickSwitcherShow,
  SHOW_ACTION_SHEET_QUICK_SWITCHER: handleQuickSwitcherShow,
  QUICKSWITCHER_HIDE: handleQuickSwitcherHide,
  OVERLAY_SET_INPUT_LOCKED: handleQuickSwitcherHide,
  HIDE_ACTION_SHEET_QUICK_SWITCHER: handleQuickSwitcherHide,
  QUICKSWITCHER_SEARCH: function handleQuickSwitcherSearch(arg0) {
    let obj2;
    let query;
    ({ query, queryMode } = arg0);
    const trimmed = query.trim();
    if (null == _null) {
      return false;
    } else {
      if (queryMode !== queryMode) {
        let tmp6;
        if (null == queryMode) {
          const items = [, , , , , , , ];
          const setResultTypes2 = _null.setResultTypes;
          items[0] = _mod9226.AutocompleterResultTypes.USER;
          items[1] = _mod9226.AutocompleterResultTypes.GROUP_DM;
          items[2] = _mod9226.AutocompleterResultTypes.TEXT_CHANNEL;
          items[3] = _mod9226.AutocompleterResultTypes.GUILD;
          items[4] = _mod9226.AutocompleterResultTypes.APPLICATION;
          items[5] = _mod9226.AutocompleterResultTypes.GAME_PROFILE;
          items[6] = _mod9226.AutocompleterResultTypes.LINK;
          items[7] = _mod9226.AutocompleterResultTypes.IN_APP_NAVIGATION;
          setResultTypes2(items);
          tmp6 = require;
        } else {
          const tmp2 = queryMode === _mod9226.AutocompleterResultTypes.USER || queryMode === _mod9226.AutocompleterResultTypes.USER_GLOBAL;
          if (tmp2) {
            const items1 = [_mod9226.AutocompleterResultTypes.USER];
            _null.setResultTypes(items1);
            tmp6 = tmp31;
          } else {
            const items2 = [queryMode];
            _null.setResultTypes(items2);
            tmp6 = tmp31;
          }
        }
        let num = 5;
        const setLimit = _null.setLimit;
        if (null != queryMode) {
          num = 100;
        }
        setLimit(num);
        const guildId = SelectedGuildStore.getGuildId();
        if (queryMode === tmp6(9226).AutocompleterResultTypes.USER) {
          if (null != guildId) {
            const obj = { userFilters: obj2 };
            obj2 = { guild: guildId, friends: true };
            _null.setOptions(obj, true);
          }
        }
        if (queryMode === tmp6(9226).AutocompleterResultTypes.VOICE_CHANNEL) {
          _null.setOptions({ voiceChannelGuildFilter: null }, true);
        } else {
          _null.setOptions({ userFilters: null, voiceChannelGuildFilter: "DARK" }, true);
        }
      }
      if (queryMode === _mod9226.AutocompleterResultTypes.USER) {
        let guildId1 = SelectedGuildStore.getGuildId();
        if (guildId1 == null) {
          guildId1 = null;
        }
        _null.search(trimmed, guildId1);
      } else {
        _null.search(trimmed, undefined);
      }
    }
  },
  QUICKSWITCHER_SELECT: function handleQuickSwitcherSelect(selectedIndex) {
    selectedIndex = selectedIndex.selectedIndex;
  },
  QUICKSWITCHER_SWITCH_TO: function handleQuickSwitcherSwitchTo() {
    const tmp = c28;
    if (tmp) {
      return false;
    } else {
      c28 = true;
      const Storage = Storage2.Storage;
      const result = Storage.set(seenQSTutorial, true);
    }
  },
  CHANNEL_SELECT: function handleChannelSelect(channelId) {
    let found2;
    let found3;
    channelId = channelId.channelId;
    let obj4 = null;
    if (null != channelId) {
      if (!isStaticChannelRoute(channelId)) {
        const found = found2.filter((item) => item !== channelId);
        found2 = found;
        found.unshift(channelId);
        if (found2.length > 8) {
          found2.length = 8;
        }
        const obj = { type: "channel", id: channelId };
        const found1 = found3.filter((type) => !(type.type === obj.type && type.id === tmp.id));
        found3 = found1;
        found1.unshift(obj);
        if (found3.length > 8) {
          found3.length = 8;
        }
        const sidebarState = ChannelSectionStore.getSidebarState(channelId);
        let type;
        if (sidebarState != null) {
          type = sidebarState.type;
        }
        if (type === obj4(8481).SidebarType.VIEW_CHANNEL) {
          if (sidebarState.channelId !== channelId) {
            if (null != ChannelSectionStore.getCurrentSidebarChannelId(channelId)) {
              if (null == ChannelSectionStore.getGuildSidebarState(tmp)) {
                const channelId2 = sidebarState.channelId;
                const tmp22 = found2;
                found2 = found2.filter((item) => item !== channelId);
                found2.unshift(channelId2);
                const tmp23 = found3;
                if (found2.length > 8) {
                  found2.length = 8;
                }
                const obj3 = { type: "channel", id: channelId2 };
                found3 = found3.filter((type) => !(type.type === obj.type && type.id === tmp.id));
                found3.unshift(obj3);
                if (found3.length > 8) {
                  found3.length = 8;
                }
                obj4 = { parentId: channelId, channelId: sidebarState.channelId, historyBeforeRestore: tmp22, recentHistoryBeforeRestore: tmp23 };
                const _queueMicrotask = queueMicrotask;
                queueMicrotask(() => {
                  if (c38 === obj4) {
                    c38 = null;
                  }
                });
              }
            }
          }
        }
      }
    }
    return false;
  },
  CONJURE_PAGES_VISIT: function handleConjurePagesVisit(projectId) {
    projectId = projectId.projectId;
    let c38 = null;
    if (null == projectId) {
      return false;
    } else {
      const obj = { type: "conjure_project", id: projectId };
      const found = recentHistory.filter((type) => !(type.type === obj.type && type.id === tmp.id));
      recentHistory = found;
      found.unshift(obj);
      if (recentHistory.length > 8) {
        recentHistory.length = 8;
      }
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: handleConjureProjectRemoved,
  CONJURE_PROJECT_ACCESS_REFUSED: handleConjureProjectRemoved,
  CONJURE_PROJECTS_FETCH_SUCCESS: handleConjureProjectsUpdated,
  CONJURE_PROJECT_UPDATE_SUCCESS: handleConjureProjectsUpdated,
  CONJURE_PROJECT_CREATE_SUCCESS: handleConjureProjectsUpdated,
  SIDEBAR_VIEW_CHANNEL: function handleSidebarViewChannel(sidebarType) {
    _null = null;
    if (sidebarType.sidebarType !== SidebarActionTypes.SidebarType.VIEW_CHANNEL) {
      return false;
    } else {
      const tmp2 = null != _null && _null.parentId === sidebarType.baseChannelId && _null.channelId !== sidebarType.channelId;
      if (tmp2) {
        ({ historyBeforeRestore: channelHistory, recentHistoryBeforeRestore: recentHistory } = _null);
      }
      const channelId = sidebarType.channelId;
      const found = channelHistory.filter((item) => item !== channelId);
      channelHistory = found;
      found.unshift(channelId);
      if (channelHistory.length > 8) {
        channelHistory.length = 8;
      }
      const obj = { type: "channel", id: channelId };
      const found1 = recentHistory.filter((type) => !(type.type === obj.type && type.id === tmp.id));
      recentHistory = found1;
      found1.unshift(obj);
      if (recentHistory.length > 8) {
        recentHistory.length = 8;
      }
    }
  },
  CHANNEL_RTC_UPDATE_CHAT_OPEN: function handleChannelRTCUpdateChatOpen(channelId) {
    channelId = channelId.channelId;
    if (channelId.chatOpen) {
      const tmp = channelHistory;
      if (channelHistory[0] !== channelId) {
        const found = channelHistory.filter((item) => item !== channelId);
        channelHistory = found;
        found.unshift(channelId);
        if (channelHistory.length > 8) {
          channelHistory.length = 8;
        }
        const obj = { type: "channel", id: channelId };
        const found1 = recentHistory.filter((type) => !(type.type === obj.type && type.id === tmp.id));
        recentHistory = found1;
        found1.unshift(obj);
        if (recentHistory.length > 8) {
          recentHistory.length = 8;
        }
      }
    }
    return false;
  },
  GAME_AUTOCOMPLETE_FETCH_SUCCESS: handleGameAutocompleteSettled,
  GAME_AUTOCOMPLETE_FETCH_FAILURE: handleGameAutocompleteSettled
};
const quickSwitcherStoreClass = new QuickSwitcherStoreClass(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/quickswitcher/QuickSwitcherStore.tsx");

export default quickSwitcherStoreClass;
export { generateResultFromId };
