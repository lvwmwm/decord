// Module ID: 6270
// Function ID: 6271
// Name: AutocompleteUtils
// Dependencies: [32, 6271, 6284, 5594, 6324, 6325, 6330, 5332, 5253, 5306, 1411, 5250, 6333, 5329, 5311, 5305, 5262, 6334, 5330, 5787, 5340, 5302, 5768, 1392, 6795, 1071, 6796, 5256, 3, 6797, 5271, 5973, 6798, 2162, 5599, 6799, 6327, 12, 2170, 1258, 6800, 5335, 6023, 15754, 1114, 11, 9883, 5226, 7938, 12669, 15755, 5231, 11857, 12518, 6910, 15756, 2]
// Exports: getBoosterMap, getGameProfileMatchTier

// Module 6270 (AutocompleteUtils)
import LoggerDefault from "Logger" /* 3 */;
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import _modDef12 from "module_12" /* 12 */;
import intl13 from "intl" /* 1114 */;
import GlobalUtils from "GlobalUtils" /* 1258 */;
import StringUtils from "StringUtils" /* 2162 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5231 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import GuildRoleRecord from "GuildRoleRecord" /* 5306 */;
import PermissionUtilsAll from "PermissionUtils" /* 5335 */;
import UserUtilsDefault from "UserUtils" /* 5599 */;
import RegexUtilsDefault from "RegexUtils" /* 5973 */;
import useChannelName from "useChannelName" /* 6023 */;
import StickersTypes from "StickersTypes" /* 6327 */;
import autocompleter_AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6796 */;
import utils_AutocompleteUtils from "utils/AutocompleteUtils" /* 6797 */;
import fuzzysearchDefault from "fuzzysearch" /* 6798 */;
import sortByMatchScoreDefault from "sortByMatchScore" /* 6799 */;
import GuildUtilsDefault from "GuildUtils" /* 6800 */;
import isSoundValidDefault from "isSoundValid" /* 6910 */;
import OnboardingHomeUtils from "OnboardingHomeUtils" /* 7938 */;
import useGuildOnboardingAvailable from "useGuildOnboardingAvailable" /* 12669 */;
import compareChannelsByScoreAndPositionDefault from "compareChannelsByScoreAndPosition" /* 15755 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import InAppNavigationRecord from "InAppNavigationRecord" /* 6271 */;
import EmojiStore from "EmojiStore" /* 6284 */;
import SoundboardStore from "SoundboardStore" /* 5594 */;
import StickersPersistedStore from "StickersPersistedStore" /* 6324 */;
import StickersStore from "StickersStore" /* 6325 */;
import ActiveJoinedThreadsStore from "ActiveJoinedThreadsStore" /* 6330 */;
import JoinedThreadsStore from "JoinedThreadsStore" /* 5332 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import UserRecord from "UserRecord" /* 1411 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import FrecencyStore from "FrecencyStore" /* 6333 */;
import GuildChannelStore_mod from "GuildChannelStore" /* 5329 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildRoleStore from "GuildRoleStore" /* 5305 */;
import GuildStore from "GuildStore" /* 5262 */;
import MessageStore from "MessageStore" /* 6334 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import PresenceStore from "PresenceStore" /* 5787 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import UserStore from "UserStore" /* 1392 */;
import SKUStore from "SKUStore" /* 6795 */;
import Constants from "Constants" /* 1071 */;
import FunctionUtils from "FunctionUtils" /* 2170 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, displayName, importDefault, nickname, record, set;

let ChannelTypes;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_38;
let closure_39;
let closure_41;
let closure_42;
let hasOwnProperty;
let map1;
let metroRequire;
const f93834 = (author) => author.author.id;
const f93835 = (author) => user.getUser(author.author.id);
function NOOP() {
  return true;
}
function calculateScore(score, boosters) {
  let num = score;
  if (score === undefined) {
    num = 0;
  }
  let num2 = boosters;
  const result = 1000 * num;
  if (boosters == null) {
    num2 = 1;
  }
  return result * num2;
}
function getMatchValue(toLocaleLowerCaseResult1, normalizedQuery, flag) {
  let containQuery;
  let exactQuery;
  let queryLower;
  function multiTokenMatch(queryLower, toLocaleLowerCaseResult1) {
    let closure_0 = toLocaleLowerCaseResult1;
    const parts = queryLower.split(/(?:,| )+/);
    return parts.every((item) => {
      const obj = RegexUtilsDefault;
      const regExp = new RegExp(obj.escape(item), "i");
      return regExp.test(toLocaleLowerCaseResult1);
    });
  }
  ({ exactQuery, containQuery, queryLower } = normalizedQuery);
  if (flag === undefined) {
    flag = true;
  }
  try {
    if (exactQuery.test(toLocaleLowerCaseResult1)) {
      let num5 = 7;
      if (toLocaleLowerCaseResult1.toLocaleLowerCase() === queryLower) {
        num5 = c46;
      }
      return num5;
    } else if (containQuery.test(toLocaleLowerCaseResult1)) {
      return 5;
    } else if (multiTokenMatch(queryLower, toLocaleLowerCaseResult1)) {
      return 3;
    } else {
      if (flag) {
        if (fuzzysearchDefault(queryLower, toLocaleLowerCaseResult1)) {
          return 1;
        }
      }
      return 0;
    }
  } catch (tmp4) {
    logger.error(tmp4);
  }
}
function isValidGuildMember(joinedAt) {
  joinedAt = undefined;
  if (joinedAt != null) {
    joinedAt = joinedAt.joinedAt;
  }
  return null != joinedAt && !joinedAt.isPending;
}
function getSearchNames(arg0) {
  const obj = StringUtils;
  const stripDiacriticsResult = obj.stripDiacritics(arg0);
  items = [stripDiacriticsResult, ];
  let normalizeResult = stripDiacriticsResult;
  const obj2 = /^[ -~]*$/;
  if (!obj2.test(stripDiacriticsResult)) {
    const normalizer = StringUtils;
    normalizeResult = normalizer.normalize(stripDiacriticsResult);
  }
  items[1] = normalizeResult;
  return items;
}
function getRecordSearchNames(arg0, toLocaleLowerCaseResult) {
  const value = weakMap.get(arg0);
  let name;
  const obj = weakMap;
  if (value != null) {
    name = value.name;
  }
  if (name === toLocaleLowerCaseResult) {
    return value.variants;
  } else {
    const obj3 = StringUtils;
    const stripDiacriticsResult = obj3.stripDiacritics(toLocaleLowerCaseResult);
    items = [stripDiacriticsResult, ];
    let normalizeResult = stripDiacriticsResult;
    const obj4 = /^[ -~]*$/;
    const tmp5 = require;
    if (!obj4.test(stripDiacriticsResult)) {
      const normalizer = tmp5(2162);
      normalizeResult = normalizer.normalize(stripDiacriticsResult);
    }
    items[1] = normalizeResult;
    const obj2 = { name: toLocaleLowerCaseResult, variants: items };
    const result = obj.set(arg0, obj2);
    return items;
  }
}
function queryMemberList(allowSnowflake) {
  let boosters;
  let filter;
  let limit;
  let members;
  let num3;
  let num4;
  let num5;
  let num6;
  let query;
  let str6;
  let str7;
  let str8;
  let str9;
  let tmp34;
  let tmp35;
  let tmp38;
  let tmp39;
  ({ query, members, limit, filter, boosters } = allowSnowflake);
  allowSnowflake = allowSnowflake.allowSnowflake;
  const users = UserStore.getUsers();
  const guildId = SelectedGuildStore.getGuildId();
  const toLocaleLowerCaseResult = query.toLocaleLowerCase();
  const normalizer = StringUtils;
  const normalizeResult = normalizer.normalize(toLocaleLowerCaseResult);
  items = [];
  items1 = [];
  let num = 0;
  let num2 = 0;
  if (0 < members.length) {
    do {
      let str;
      let tmp8;
      let str2;
      let tmp4 = members[num2];
      if (tmp4 instanceof UserRecord) {
        let nick1 = GuildMemberStore.getNick(guildId, tmp4.id);
        let toLocaleLowerCaseResult1;
        if (nick1 != null) {
          toLocaleLowerCaseResult1 = nick1.toLocaleLowerCase();
        }
        str = toLocaleLowerCaseResult1;
        tmp8 = tmp4;
      } else {
        let nick = tmp4.nick;
        if (nick != null) {
          str = nick.toLocaleLowerCase();
        }
        tmp8 = users[tmp4.userId];
      }
      let tmp11 = importDefault;
      let obj2 = UserUtilsDefault;
      let globalName = obj2.getGlobalName(tmp8);
      if (globalName != null) {
        str2 = globalName.toLocaleLowerCase();
      }
      let sum = num;
      if (null != tmp8) {
        if (null == filter) {
          let items2;
          let items3;
          let username = tmp8.username;
          let str3 = username.toLocaleLowerCase();
          let tmp15 = require;
          let obj4 = StringUtils;
          let str4 = obj4.stripDiacritics(str3);
          let normalizer2 = StringUtils;
          let str5 = normalizer2.normalize(str4);
          if (null == str) {
            items2 = [null, null];
          } else {
            let tmp15Result = tmp15(2162);
            let stripDiacriticsResult = tmp15Result.stripDiacritics(str);
            items2 = [stripDiacriticsResult, ];
            let normalizer3 = tmp15(2162);
            items2[1] = normalizer3.normalize(stripDiacriticsResult);
          }
          let tmp17 = _slicedToArray;
          let tmp18 = _slicedToArray(items2, 2);
          [str6, str7] = tmp18;
          if (null == str2) {
            items3 = [null, null];
          } else {
            let tmp15Result2 = tmp15(2162);
            let stripDiacriticsResult1 = tmp15Result2.stripDiacritics(str2);
            items3 = [stripDiacriticsResult1, ];
            let normalizer4 = tmp15(2162);
            items3[1] = normalizer4.normalize(stripDiacriticsResult1);
          }
          let tmp17Result = tmp17(items3, 2);
          [str8, str9] = tmp17Result;
          if (!allowSnowflake) {
            if (str3.substring(0, toLocaleLowerCaseResult.length) !== toLocaleLowerCaseResult) {
              if (str4.substring(0, toLocaleLowerCaseResult.length) !== toLocaleLowerCaseResult) {
                let substr;
                if (str != null) {
                  substr = str.substring(0, toLocaleLowerCaseResult.length);
                }
                if (substr !== toLocaleLowerCaseResult) {
                  let substr1;
                  if (str6 != null) {
                    substr1 = str6.substring(0, toLocaleLowerCaseResult.length);
                  }
                  if (substr1 !== toLocaleLowerCaseResult) {
                    let substr2;
                    if (str2 != null) {
                      substr2 = str2.substring(0, toLocaleLowerCaseResult.length);
                    }
                    if (substr2 !== toLocaleLowerCaseResult) {
                      let substr3;
                      if (str8 != null) {
                        substr3 = str8.substring(0, toLocaleLowerCaseResult.length);
                      }
                      if (substr3 !== toLocaleLowerCaseResult) {
                        if (str5.substring(0, normalizeResult.length) !== normalizeResult) {
                          let substr4;
                          if (str7 != null) {
                            substr4 = str7.substring(0, normalizeResult.length);
                          }
                          if (substr4 !== normalizeResult) {
                            let substr5;
                            if (str9 != null) {
                              substr5 = str9.substring(0, normalizeResult.length);
                            }
                            if (substr5 !== normalizeResult) {
                              let tmp32 = num < 50;
                              if (num < 50) {
                                let tmp27 = tmp11(6798)(toLocaleLowerCaseResult, str4) || tmp11(6798)(normalizeResult, str5);
                                if (!tmp27) {
                                  let tmp28 = null != str6 && tmp11(6798)(toLocaleLowerCaseResult, str6);
                                  tmp27 = tmp28;
                                }
                                if (!tmp27) {
                                  let tmp29 = null != str7 && tmp11(6798)(normalizeResult, str7);
                                  tmp27 = tmp29;
                                }
                                if (!tmp27) {
                                  let tmp30 = null != str8 && tmp11(6798)(toLocaleLowerCaseResult, str8);
                                  tmp27 = tmp30;
                                }
                                if (!tmp27) {
                                  let tmp31 = null != str9 && tmp11(6798)(normalizeResult, str9);
                                  tmp27 = tmp31;
                                }
                                tmp32 = tmp27;
                              }
                              sum = num;
                              if (tmp32) {
                                let obj = { type: AutocompleterResultTypes.USER, record: tmp8, score: 1000 * num3, comparator: tmp34, sortable: tmp35 };
                                num3 = undefined;
                                let push = items1.push;
                                if (boosters != null) {
                                  num3 = boosters[tmp8.id];
                                }
                                if (num3 == null) {
                                  num3 = 1;
                                }
                                tmp34 = str2;
                                if (str2 == null) {
                                  tmp34 = str;
                                }
                                if (tmp34 == null) {
                                  tmp34 = str3;
                                }
                                tmp35 = str8;
                                if (str8 == null) {
                                  tmp35 = str6;
                                }
                                if (tmp35 == null) {
                                  tmp35 = str4;
                                }
                                let arr = push(obj);
                                sum = num + 1;
                              }
                            }
                          }
                        }
                        let obj3 = { type: AutocompleterResultTypes.USER, record: tmp8, score: 1000 * num4, comparator: tmp38, sortable: tmp39 };
                        num4 = undefined;
                        let push2 = items.push;
                        if (boosters != null) {
                          num4 = boosters[tmp8.id];
                        }
                        if (num4 == null) {
                          num4 = 1;
                        }
                        tmp38 = str2;
                        if (str2 == null) {
                          tmp38 = str;
                        }
                        if (tmp38 == null) {
                          tmp38 = str3;
                        }
                        tmp39 = str8;
                        if (str8 == null) {
                          tmp39 = str6;
                        }
                        if (tmp39 == null) {
                          tmp39 = str4;
                        }
                        let push2Result = push2(obj3);
                        sum = num;
                      }
                    }
                  }
                }
              }
            }
          }
          let obj5 = { type: AutocompleterResultTypes.USER, record: tmp8, score: 1000 * num5 * num6, comparator: str2, sortable: str8 };
          num5 = c46;
          num6 = undefined;
          let push3 = items.push;
          if (boosters != null) {
            num6 = boosters[tmp8.id];
          }
          if (num5 === undefined) {
            num5 = 0;
          }
          if (num6 == null) {
            num6 = 1;
          }
          if (str2 == null) {
            str2 = str;
          }
          if (str2 == null) {
            str2 = str3;
          }
          if (str8 == null) {
            str8 = str6;
          }
          if (str8 == null) {
            str8 = str4;
          }
          let push3Result = push3(obj5);
          sum = num;
        } else {
          sum = num;
        }
      }
      num2 = num2 + 1;
      num = sum;
    } while (num2 < members.length);
  }
  const sorted = items.sort(sortByMatchScoreDefault);
  let combined = items;
  if (items.length < limit) {
    const sorted1 = items1.sort(sortByMatchScoreDefault);
    const _Math = Math;
    combined = items.concat(items1.slice(0, Math.max(0, limit - items.length)));
  }
  if (combined.length > limit) {
    combined.length = limit;
  }
  return combined;
}
function getPriorityForStickerMetadataType(arg0) {
  if (StickersTypes.StickerMetadataTypes.STICKER_NAME === arg0) {
    return 11;
  } else if (StickersTypes.StickerMetadataTypes.CORRELATED_EMOJI === arg0) {
    return 6;
  } else if (StickersTypes.StickerMetadataTypes.TAG === arg0) {
    return 1;
  } else {
    if (StickersTypes.StickerMetadataTypes.GUILD_NAME !== arg0) {
      if (StickersTypes.StickerMetadataTypes.PACK_NAME !== arg0) {
        return 1;
      }
    }
    return 8;
  }
}
function isPartialTypeMatch(type, type2) {
  const tmp = type === GUILD_SELECTABLE_CHANNELS_KEY && authStore3(type2);
  return tmp;
}
function createSearchQuery(query) {
  let obj4;
  let regExp;
  let regExp1;
  let regExp2;
  let regExp3;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let flag2 = flag;
  if (flag === undefined) {
    flag2 = false;
  }
  const toLocaleLowerCaseResult = query.toLocaleLowerCase();
  const obj = RegexUtilsDefault;
  const str = obj.escape(toLocaleLowerCaseResult);
  let replaced = str;
  if (flag2) {
    replaced = str.replace(" ", "( |-)");
  }
  const obj2 = { normalizedQuery: obj4 };
  const obj3 = { queryLower: toLocaleLowerCaseResult, exactQuery: regExp, containQuery: regExp1, isFullMatch: flag2 };
  regExp = new RegExp("^" + replaced, "i");
  regExp1 = new RegExp(replaced, "i");
  merged = Object.assign(obj3);
  const normalizer = StringUtils;
  const normalizeResult = normalizer.normalize(query.toLocaleLowerCase());
  if (flag === undefined) {
    flag = false;
  }
  const toLocaleLowerCaseResult1 = normalizeResult.toLocaleLowerCase();
  const tmp3Result = RegexUtilsDefault;
  const str4 = tmp3Result.escape(toLocaleLowerCaseResult1);
  let replaced1 = str4;
  if (flag) {
    replaced1 = str4.replace(" ", "( |-)");
  }
  obj4 = { queryLower: toLocaleLowerCaseResult1, exactQuery: regExp2, containQuery: regExp3, isFullMatch: flag };
  regExp2 = new RegExp("^" + replaced1, "i");
  regExp3 = new RegExp(replaced1, "i");
  return obj2;
}
function getLiteralMatchValue(toLocaleLowerCaseResult, nextResult, flag, recordSearchNames) {
  let tmp;
  [tmp] = recordSearchNames;
  const tmp3 = getMatchValue(toLocaleLowerCaseResult, nextResult, flag);
  let bound = tmp3;
  const tmp2 = getMatchValue;
  if (tmp3 !== c46) {
    bound = tmp3;
    if (tmp !== toLocaleLowerCaseResult) {
      const _Math = Math;
      bound = Math.max(tmp3, tmp2(tmp, nextResult, flag));
    }
  }
  return bound;
}
function getLookalikeMatchValue(normalizedQuery, flag, recordSearchNames) {
  let tmp;
  let tmp2;
  [tmp, tmp2] = recordSearchNames;
  if (tmp2 !== tmp) {
    if (null != normalizedQuery.normalizedQuery) {
      const index = items1.indexOf(getMatchValue(tmp2, normalizedQuery.normalizedQuery, flag));
      let num3 = 0;
      if (-1 !== index) {
        const _Math = Math;
        num3 = arr[Math.min(Math, index + 1, arr.length - 1)];
      }
      return num3;
    }
  }
  return 0;
}
function getBestScore(toLocaleLowerCaseResult, items1, flag, recordSearchNames) {
  let num = 0;
  let tmp = null;
  flag = false;
  const iter = items1[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let tmp9 = getLiteralMatchValue(toLocaleLowerCaseResult, nextResult, flag, recordSearchNames);
    if (tmp9 > 0) {
      let tmp18 = !flag;
      if (flag) {
        tmp18 = tmp10 > num;
      }
      if (tmp18) {
        num = tmp9;
        tmp = nextResult;
        flag = true;
      }
    } else {
      let tmp11 = flag;
      if (!tmp11) {
        let tmp14 = getLookalikeMatchValue(tmp3, flag, recordSearchNames);
        if (tmp14 > num) {
          num = tmp14;
          tmp = nextResult;
        }
      }
    }
    continue;
  }
  if (null != tmp) {
    if (tmp.isFullMatch) {
      items1.length = 0;
    } else {
      items1.splice(items1.indexOf(tmp), 1);
    }
  }
  return num;
}
function getGuildName(guild_id, arg1) {
  if (null != guild_id.guild_id) {
    let tmp2 = arg1[guild_id.guild_id];
    if (null == tmp2) {
      guild_id = guild_id.guild_id;
      const guild = GuildStore.getGuild(guild_id.guild_id);
      let toLocaleLowerCaseResult;
      if (guild != null) {
        const name = guild.name;
        toLocaleLowerCaseResult = name.toLocaleLowerCase();
      }
      arg1[guild_id] = toLocaleLowerCaseResult;
      tmp2 = toLocaleLowerCaseResult;
    }
    return tmp2;
  }
}
function getCategoryName(parent_id, arg1) {
  if (null != parent_id.parent_id) {
    let tmp2 = arg1[parent_id.parent_id];
    if (null == tmp2) {
      parent_id = parent_id.parent_id;
      const channel = ChannelStore.getChannel(parent_id.parent_id);
      let toLocaleLowerCaseResult;
      if (channel != null) {
        const name = channel.name;
        toLocaleLowerCaseResult = name.toLocaleLowerCase();
      }
      arg1[parent_id] = toLocaleLowerCaseResult;
      tmp2 = toLocaleLowerCaseResult;
    }
    return tmp2;
  }
}
({ InAppNavigationRecord: hasOwnProperty, InAppNavigationType: metroRequire } = InAppNavigationRecord);
({ ChannelRecordBase: map1, isGuildChannelType: closure_14, isGuildSelectableChannelType: closure_15, isGuildVocalChannelType: closure_16, isThread: closure_17, PrivateChannelRecord: closure_18, UnknownChannelRecord: closure_19 } = ChannelRecord);
const isEveryoneRole = GuildRoleRecord.isEveryoneRole;
let GuildChannelStore = GuildChannelStore_mod;
const GUILD_SELECTABLE_CHANNELS_KEY = GuildChannelStore.GUILD_SELECTABLE_CHANNELS_KEY;
const GUILD_VOCAL_CHANNELS_KEY = GuildChannelStore.GUILD_VOCAL_CHANNELS_KEY;
GuildChannelStore = GuildChannelStore_mod;
({ Permissions: closure_38, GuildFeatures: closure_39, ChannelTypes } = Constants);
({ SKUTypes: closure_41, MAX_AUTOCOMPLETE_RESULTS: closure_42 } = Constants);
const AutocompleterResultTypes = autocompleter_AutocompleterConstants.AutocompleterResultTypes;
const StaticChannelId = ChannelConstants.StaticChannelId;
let tmp6 = new LoggerDefault("AutocompleteUtils");
const logger = tmp6;
let c46 = 10;
let tmp7 = /(\t|\s)/;
const re48 = tmp7;
let closure_49 = [];
const MENTION_EVERYONE = utils_AutocompleteUtils.default.MENTION_EVERYONE;
const MENTION_HERE = utils_AutocompleteUtils.default.MENTION_HERE;
const MENTION_GAME = utils_AutocompleteUtils.default.MENTION_GAME;
const MENTION_TIMESTAMP = utils_AutocompleteUtils.default.MENTION_TIMESTAMP;
const LAUNCHABLE_APPLICATIONS = utils_AutocompleteUtils.default.LAUNCHABLE_APPLICATIONS;
class AutocompleteBoostersCache {
  constructor() {
    merged = Object.assign({ lastFrecencyVersion: null, lastRelationshipVersion: null, lastPrivateChannelsVersion: null, cache: null });
    merged[3] = new Map();
    new Map();
    return merged;
  }
  get(arg0) {
    const self = this;
    if (this.isStale()) {
      const cache = self.cache;
      cache.clear();
    }
    const cache2 = self.cache;
    const value = cache2.get(arg0);
    if (null != value) {
      return value;
    } else {
      const buildResult = self.build(arg0);
      const cache3 = self.cache;
      const result = cache3.set(arg0, buildResult);
      return buildResult;
    }
  }
  isStale() {
    const self = this;
    const version = FrecencyStore.getVersion();
    const version1 = RelationshipStore.getVersion();
    const privateChannelsVersion = ChannelStore.getPrivateChannelsVersion();
    let flag = this.lastFrecencyVersion !== version || self.lastRelationshipVersion !== version1 || self.lastPrivateChannelsVersion !== privateChannelsVersion;
    if (flag) {
      self.lastFrecencyVersion = version;
      self.lastRelationshipVersion = version1;
      self.lastPrivateChannelsVersion = privateChannelsVersion;
      flag = true;
    }
    return flag;
  }
  build(arg0) {
    let found;
    const frequentlyWithoutFetchingLatest = FrecencyStore.getFrequentlyWithoutFetchingLatest();
    const reduced = frequentlyWithoutFetchingLatest.reduce((acc, id) => {
      let tmp = acc;
      scoreWithoutFetchingLatest = scoreWithoutFetchingLatest.getScoreWithoutFetchingLatest(id.id);
      if (scoreWithoutFetchingLatest > acc) {
        tmp = scoreWithoutFetchingLatest;
      }
      return tmp;
    }, 0);
    if (AutocompleterResultTypes.GUILD === arg0) {
      found = frequentlyWithoutFetchingLatest.filter((item) => {
        const obj = require("GuildRecordUtils");
        return obj.isGuildRecord(item);
      });
    } else if (AutocompleterResultTypes.USER === arg0) {
      found = frequentlyWithoutFetchingLatest.filter((type) => type instanceof closure_1_13 && type.type === constants.DM);
    } else if (AutocompleterResultTypes.GROUP_DM === arg0) {
      found = frequentlyWithoutFetchingLatest.filter((isMultiUserDM) => {
        const tmp = isMultiUserDM instanceof closure_1_13 && isMultiUserDM.isMultiUserDM();
        return tmp;
      });
    } else if (AutocompleterResultTypes.TEXT_CHANNEL === arg0) {
      found = frequentlyWithoutFetchingLatest.filter((type) => {
        const tmp = type instanceof closure_1_13 && closure_1_15(type.type);
        return tmp;
      });
    } else {
      found = [];
      if (AutocompleterResultTypes.VOICE_CHANNEL === arg0) {
        found = frequentlyWithoutFetchingLatest.filter((isGuildVocal) => {
          const tmp = isGuildVocal instanceof closure_1_13 && isGuildVocal.isGuildVocal();
          return tmp;
        });
      }
    }
    let obj = {};
    const iter = found[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let obj2 = nextResult;
      let scoreWithoutFetchingLatest = FrecencyStore.getScoreWithoutFetchingLatest(nextResult.id);
      if (arg0 === AutocompleterResultTypes.USER) {
        if (obj2 instanceof closure_18) {
          let type = obj2.type;
          if (ChannelTypes.DM === type) {
            obj[obj2.getRecipientId()] = 1 + scoreWithoutFetchingLatest / reduced;
          } else if (tmp17.GROUP_DM === type) {
            let length = obj2.recipients.length;
            let recipients = obj2.recipients;
            for (const item10067 of recipients) {
              obj[item10067] = 1 + scoreWithoutFetchingLatest / reduced * (1 / length);
              continue;
            }
          }
          continue;
        }
      }
      obj[obj2.id] = 1 + scoreWithoutFetchingLatest / reduced;
    }
    const friendIDs = RelationshipStore.getFriendIDs();
    const iter2 = friendIDs[Symbol.iterator]();
    const nextResult1 = iter2.next();
    while (iter2 !== undefined) {
      let num = obj[nextResult1];
      if (num == null) {
        num = 1;
      }
      obj[nextResult1] = num + 0.2;
      continue;
    }
    const dMUserIds = ChannelStore.getDMUserIds();
    const iter3 = dMUserIds[Symbol.iterator]();
    const nextResult2 = iter3.next();
    while (iter3 !== undefined) {
      let num2 = obj[nextResult2];
      if (num2 == null) {
        num2 = 1;
      }
      obj[nextResult2] = num2 + 0.1;
      continue;
    }
    return obj;
  }
}
const prototype = AutocompleteBoostersCache.prototype;
let merged = Object.assign({ lastFrecencyVersion: null, lastRelationshipVersion: null, lastPrivateChannelsVersion: null, cache: null });
const map = new Map();
merged[3] = map;
let items = [GUILD_SELECTABLE_CHANNELS_KEY, GUILD_VOCAL_CHANNELS_KEY, ChannelTypes.GUILD_CATEGORY];
const weakMap = new WeakMap();
let items1 = [10, 7, 5, 3, 1];
let closure_73 = FunctionUtils.cachedFunction(() => {
  const channelsByRecipientId = new Map();
  const recipientsById = new Map();
  const recipients = [];
  const tmp3 = recipientsById(12);
  const tmp3Result = tmp3(ChannelStore.getMutablePrivateChannels());
  const iter = tmp3Result.values();
  const valueResult = iter.value();
  const item = valueResult.forEach((isDM) => {
    if (isDM.isDM()) {
      const recipientId = isDM.getRecipientId();
      const user = UserStore.getUser(recipientId);
      const hasItem = null == recipientId || null == user || channelsByRecipientId.has(recipientId);
      if (!hasItem) {
        const result = channelsByRecipientId.set(recipientId, isDM);
        const push = recipients.push;
        const obj = { userId: recipientId, nick: RelationshipStore.getNickname(recipientId) };
        push(obj);
        const result1 = recipientsById.set(recipientId, user);
      }
    }
  });
  return { channelsByRecipientId, recipientsById, recipients };
});
let obj = {
  queryFriends(limit) {
    let filter;
    let mapped;
    let user;
    let num = limit.limit;
    const query = limit.query;
    if (num === undefined) {
      num = 10;
    }
    const obj = { query, members: mapped.filter(GlobalUtils.isNotNullish), limit: num, filter };
    filter = limit.filter;
    const friendIDs = RelationshipStore.getFriendIDs();
    mapped = friendIDs.map((item) => user.getUser(item));
    return queryMemberList(obj);
  },
  queryDMUsers(limit) {
    let filter;
    let mapped;
    let user;
    let num = limit.limit;
    const query = limit.query;
    if (num === undefined) {
      num = 10;
    }
    const obj = { query, members: mapped.filter(GlobalUtils.isNotNullish), limit: num, filter };
    filter = limit.filter;
    const dMUserIds = ChannelStore.getDMUserIds();
    mapped = dMUserIds.map((item) => user.getUser(item));
    return queryMemberList(obj);
  },
  queryChannelUsers(channelId) {
    let limit;
    let query;
    ({ query, limit } = channelId);
    channelId = channelId.channelId;
    if (limit === undefined) {
      limit = 10;
    }
    let flag = channelId.request;
    if (flag === undefined) {
      flag = true;
    }
    let flag2 = channelId.checkRecentlyTalkedOnEmptyQuery;
    if (flag2 === undefined) {
      flag2 = true;
    }
    let flag3 = channelId.allowSnowflake;
    if (flag3 === undefined) {
      flag3 = false;
    }
    let channel1;
    let obj = ChannelStore;
    const channel = ChannelStore.getChannel(channelId);
    if (null == channel) {
      return [];
    } else {
      channel1 = null;
      if (channel.isThread()) {
        channel1 = obj.getChannel(channel.parent_id);
      }
      if (channel1 == null) {
        channel1 = channel;
      }
      if (null == channel1) {
        return [];
      } else {
        let tmp6;
        if (channel1.isPrivate()) {
          const recipients = channel1.recipients;
          const mapped = recipients.map((userId) => {
            const obj = { userId, nick: nickname };
            nickname = nickname.getNickname(userId);
            if (nickname == null) {
              nickname = null;
            }
            return obj;
          });
          const currentUser = UserStore.getCurrentUser();
          tmp6 = mapped;
          if (null != currentUser) {
            let obj2 = { userId: currentUser.id, nick: null };
            mapped.push(obj2);
            tmp6 = mapped;
          }
        } else {
          if (0 === query.length) {
            if (flag2) {
              const id = channel.id;
              const channel2 = obj.getChannel(id);
              if (null != id) {
                if (null != channel2) {
                  const tmp16 = _modDef12;
                  const messages = MessageStore.getMessages(id);
                  const tmp16Result = tmp16(messages.toArray());
                  const reversed = tmp16Result.reverse();
                  const uniqByResult = reversed.uniqBy(f93834);
                  const mapped1 = uniqByResult.map(f93835);
                  const found = mapped1.filter((isNonUserBot) => {
                    if (null == isNonUserBot) {
                      return false;
                    } else if (isNonUserBot.isNonUserBot()) {
                      return false;
                    } else {
                      const guildId = channel.getGuildId();
                      let tmp3 = null == guildId;
                      if (!tmp3) {
                        const member = GuildMemberStore.getMember(guildId, isNonUserBot.id);
                        let joinedAt;
                        if (member != null) {
                          joinedAt = member.joinedAt;
                        }
                        tmp3 = null != joinedAt && !member.isPending;
                      }
                      return tmp3;
                    }
                  });
                  const mapped2 = found.map((id) => {
                    let nick;
                    const guildId = channel.getGuildId();
                    let member = null;
                    if (null != guildId) {
                      member = GuildMemberStore.getMember(guildId, id.id);
                    }
                    const obj = { type: AutocompleterResultTypes.USER, record: id, score: 0, comparator: nick };
                    nick = undefined;
                    if (member != null) {
                      nick = member.nick;
                    }
                    if (nick == null) {
                      const obj2 = UserUtilsDefault;
                      nick = obj2.getName(id);
                    }
                    return obj;
                  });
                  const iter = mapped2.take(limit);
                  items = iter.value();
                }
                if (items.length > 0) {
                  return items;
                }
              }
              items = [];
            }
          }
          const members = GuildMemberStore.getMembers(channel1.guild_id);
          const found1 = members.filter(isValidGuildMember);
          tmp6 = found1;
          if (flag) {
            const obj3 = GuildUtilsDefault;
            const members1 = obj3.requestMembers(channel1.guild_id, query, limit);
            tmp6 = found1;
          }
        }
        const obj4 = {
          query,
          members: tmp6,
          limit,
          filter(user) {
                let isPrivateResult = channel1.isPrivate();
                const tmp = channel1;
                if (!isPrivateResult) {
                  const obj2 = { permission: constants.VIEW_CHANNEL, user, context: tmp };
                  const obj = PermissionUtilsAll;
                  isPrivateResult = obj.can(obj2);
                }
                return isPrivateResult;
              },
          allowSnowflake: flag3
        };
        return queryMemberList(obj4);
      }
    }
  },
  queryGuildUsers(request) {
    let allowSnowflake;
    let filter;
    let guildId;
    let limit;
    let query;
    let user;
    ({ guildId, query, limit } = request);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = request.request;
    if (flag === undefined) {
      flag = true;
    }
    let flag2 = request.checkRecentlyTalkedOnEmptyQuery;
    if (flag2 === undefined) {
      flag2 = true;
    }
    ({ filter, allowSnowflake } = request);
    if (null == GuildStore.getGuild(guildId)) {
      return [];
    } else {
      if (0 === query.length) {
        if (flag2) {
          const channelId = SelectedChannelStore.getChannelId(guildId);
          let tmp3 = ChannelStore;
          const channel = ChannelStore.getChannel(channelId);
          if (null != channelId) {
            if (null != channel) {
              const tmp14 = _modDef12;
              const messages = MessageStore.getMessages(channelId);
              const tmp14Result = tmp14(messages.toArray());
              const reversed = tmp14Result.reverse();
              const uniqByResult = reversed.uniqBy(f93834);
              const mapped = uniqByResult.map(f93835);
              const found = mapped.filter((isNonUserBot) => {
                if (null == isNonUserBot) {
                  return false;
                } else if (isNonUserBot.isNonUserBot()) {
                  return false;
                } else {
                  const guildId = channel.getGuildId();
                  let tmp3 = null == guildId;
                  if (!tmp3) {
                    const member = GuildMemberStore.getMember(guildId, isNonUserBot.id);
                    let joinedAt;
                    if (member != null) {
                      joinedAt = member.joinedAt;
                    }
                    tmp3 = null != joinedAt && !member.isPending;
                  }
                  return tmp3;
                }
              });
              const mapped1 = found.map((id) => {
                let nick;
                const guildId = channel.getGuildId();
                let member = null;
                if (null != guildId) {
                  member = GuildMemberStore.getMember(guildId, id.id);
                }
                const obj = { type: AutocompleterResultTypes.USER, record: id, score: 0, comparator: nick };
                nick = undefined;
                if (member != null) {
                  nick = member.nick;
                }
                if (nick == null) {
                  const obj2 = UserUtilsDefault;
                  nick = obj2.getName(id);
                }
                return obj;
              });
              const iter = mapped1.take(limit);
              items = iter.value();
            }
            if (items.length > 0) {
              return items;
            }
          }
          items = [];
        }
      }
      const members = GuildMemberStore.getMembers(guildId);
      const found1 = members.filter(isValidGuildMember);
      if (flag) {
        flag = query.length > 0;
      }
      if (flag) {
        let obj = GuildUtilsDefault;
        const members1 = obj.requestMembers(guildId, query, limit);
      }
      let obj2 = { query, members: found1, limit, filter, allowSnowflake };
      return queryMemberList(obj2);
    }
  },
  queryUsers(limit) {
    let boosters;
    let filter;
    let query;
    let num = limit.limit;
    ({ query, filter, boosters } = limit);
    if (num === undefined) {
      num = 10;
    }
    const obj = { query, members: limit.users, limit: num, filter, allowSnowflake: limit.allowSnowflake, boosters };
    return queryMemberList(obj);
  },
  queryAllUsers(request) {
    let boosters;
    let filter;
    let iter;
    let limit;
    let query;
    ({ query, limit } = request);
    ({ filter, boosters } = request);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = request.request;
    if (flag === undefined) {
      flag = true;
    }
    const tmp = flag && query.length > 0;
    if (tmp) {
      const obj = GuildUtilsDefault;
      const members = obj.requestMembers(null, query, limit);
    }
    const queryUsers = this.queryUsers;
    const obj2 = { query, limit, request: flag, filter, boosters, users: iter.value() };
    const tmp6 = _modDef12;
    const tmp6Result = tmp6(UserStore.getUsers());
    iter = tmp6Result.values();
    return queryUsers(obj2);
  },
  queryChannels(fuzzy) {
    let guildId;
    let limit;
    let obj9;
    let query;
    let tmp3;
    let valueResult;
    function getSeparatedQueries(query, flag2) {
      let flag = flag2;
      if (flag2 === undefined) {
        flag = false;
      }
      const parts = query.split(" ");
      const found = parts.filter((item) => "" !== item || flag);
      const mapped = found.map((item) => closure_1_66(item));
      if (query.includes(" ")) {
        mapped.unshift(closure_66(query, true));
      }
      return mapped;
    }
    function includesThreads(type) {
      let tmp = type === GUILD_SELECTABLE_CHANNELS_KEY;
      if (!tmp) {
        tmp = type !== GUILD_VOCAL_CHANNELS_KEY && closure_1_17(type);
        const tmp3 = type !== GUILD_VOCAL_CHANNELS_KEY && closure_1_17(type);
      }
      return tmp;
    }
    ({ query, guildId, limit } = fuzzy);
    if (limit === undefined) {
      limit = closure_42;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let filter = fuzzy.filter;
    if (filter === undefined) {
      filter = NOOP;
    }
    let type = fuzzy.type;
    if (type === undefined) {
      type = GUILD_SELECTABLE_CHANNELS_KEY;
    }
    let flag2 = fuzzy.allowEmptyQueries;
    if (flag2 === undefined) {
      flag2 = false;
    }
    let flag3 = fuzzy.requireVocalConnectAccess;
    if (flag3 === undefined) {
      flag3 = true;
    }
    let boosters = fuzzy.boosters;
    if (boosters === undefined) {
      boosters = {};
    }
    const allowSnowflake = fuzzy.allowSnowflake;
    const includeAllThreads = fuzzy.includeAllThreads;
    let tmp = getSeparatedQueries(query, flag2);
    const tmp2 = includesThreads(type);
    if (null != guildId) {
      const tmp13 = _modDef12;
      const tmp13Result = tmp13(GuildChannelStore.getChannels(guildId)[type]);
      let mapped = tmp13Result.map((channel) => channel.channel);
      const concat2 = mapped.concat;
      const tmp11 = importDefault;
      if (tmp2) {
        let allThreadsForGuild;
        if (includeAllThreads) {
          allThreadsForGuild = ChannelStore.getAllThreadsForGuild(guildId);
        } else {
          allThreadsForGuild = ActiveJoinedThreadsStore.computeAllActiveJoinedThreads(guildId);
        }
        items = allThreadsForGuild;
      } else {
        items = [];
      }
      const iter2 = concat2(items);
      valueResult = iter2.value();
      tmp3 = tmp11;
    } else {
      let allActiveJoinedThreads;
      tmp3 = importDefault;
      const tmp6 = _modDef12;
      const tmp6Result = tmp6(ChannelStore.loadAllGuildAndPrivateChannelsFromDisk());
      const values = tmp6Result.values();
      const concat = values.concat;
      if (tmp2) {
        allActiveJoinedThreads = ActiveJoinedThreadsStore.computeAllActiveJoinedThreads();
      } else {
        allActiveJoinedThreads = [];
      }
      const iter = concat(allActiveJoinedThreads);
      valueResult = iter.value();
    }
    const obj = {};
    items1 = [];
    const tmp3Result = tmp3(12);
    const memoizeResult = tmp3Result.memoize(getSearchNames);
    const maxScore = FrecencyStore.getMaxScore();
    const iter3 = valueResult[Symbol.iterator]();
    const nextResult = iter3.next();
    while (iter3 !== undefined) {
      let obj5 = nextResult;
      let tmp22 = type;
      let type2 = nextResult.type;
      let tmp23 = type2;
      let tmp24 = null != guildId;
      if (type === type2) {
        if (!gesture(obj5.type)) {
          if (filter(obj5)) {
            let tmp68;
            let items2 = [];
            let arraySpreadResult = HermesBuiltin.arraySpread(items2, tmp, 0);
            let arr6 = items2;
            let obj6 = useChannelName;
            let channelName = obj6.computeChannelName(obj5, UserStore, RelationshipStore);
            let toLocaleLowerCaseResult = channelName.toLocaleLowerCase();
            let tmp57 = allowSnowflake;
            if (tmp57) {
              tmp57 = query === obj5.id;
            }
            let tmp59 = tmp57;
            if (tmp59) {
              tmp68 = c46;
            } else {
              tmp68 = getBestScore(toLocaleLowerCaseResult, items2, flag, getRecordSearchNames(obj5, toLocaleLowerCaseResult));
            }
            let sum = tmp68;
            if (0 !== tmp68) {
              if (arr6.length > 0) {
                let items3 = [getGuildName(obj5, obj), ];
                items3[1] = getCategoryName(obj5, obj);
                for (const item10161 of items3) {
                  let tmp71 = item10161;
                  if (null != item10161) {
                    if ("" !== tmp71) {
                      let flag4 = false;
                      let tmp77 = getBestScore(item10161, arr6, false, memoizeResult(tmp71));
                      if (0 !== tmp77) {
                        sum = sum + 0.5 * tmp78;
                      }
                    }
                  }
                  continue;
                }
                let _Math = Math;
                sum = Math.min(6, sum);
              }
              if (0 !== sum) {
                if (arr6.length <= 1) {
                  if (1 === arr6.length) {
                  }
                  if (isPartialTypeMatch(type, obj5.type)) {
                    let _Math2 = Math;
                    sum = Math.max(sum - 1, 0.5);
                  }
                  if (obj5.isThread()) {
                    if (!obj5.isActiveThread()) {
                      sum = sum - 3;
                    }
                    if (!JoinedThreadsStore.hasJoined(obj5.id)) {
                      sum = sum - 5;
                    }
                  }
                  let _Math3 = Math;
                  let scoreWithoutFetchingLatest = FrecencyStore.getScoreWithoutFetchingLatest(obj5.id);
                  if (scoreWithoutFetchingLatest == null) {
                    scoreWithoutFetchingLatest = 0 / maxScore;
                  }
                  let num3 = 7;
                  let _Math4 = Math;
                  let min2 = Math.min;
                  let sum1 = sum + 3 * min(scoreWithoutFetchingLatest, 1);
                  if (sum >= 7) {
                    num3 = c46;
                  }
                  let min2Result = min2(sum1, num3);
                  let push = items1.push;
                  let tmp102 = AutocompleterResultTypes;
                  let obj2 = { type: authStore3(obj5.type) ? tmp102.VOICE_CHANNEL : tmp102.TEXT_CHANNEL, record: obj5, score: calculateScore(min2Result, boosters[obj5.id]), comparator: obj9.computeChannelName(obj5, UserStore, RelationshipStore), sortable: toLocaleLowerCaseResult };
                  obj9 = useChannelName;
                  let arr = push(obj2);
                }
              }
            }
          }
        } else {
          let can = PermissionStore.can;
          if (flag3) {
            let VIEW_CHANNEL = obj5.accessPermissions;
          } else {
            VIEW_CHANNEL = constants2.VIEW_CHANNEL;
          }
        }
      } else {
        let tmp25 = tmp24;
        if (tmp25) {
          let tmp32;
          if (tmp22 === GUILD_SELECTABLE_CHANNELS_KEY) {
            let tmp37 = closure_15(tmp23);
            if (!tmp37) {
              tmp37 = authStore3(tmp23);
            }
            tmp32 = tmp37;
          } else {
            tmp32 = tmp22 === GUILD_VOCAL_CHANNELS_KEY;
            if (tmp32) {
              tmp32 = authStore3(tmp23);
            }
          }
        }
      }
      continue;
    }
    const sorted = items1.sort(sortByMatchScoreDefault);
    const tmp114 = null != limit && items1.length > limit;
    if (tmp114) {
      items1.length = limit;
    }
    return items1;
  },
  queryGuilds(fuzzy) {
    let allowSnowflake;
    let filter;
    let limit;
    let query;
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    ({ filter, allowSnowflake } = fuzzy);
    if (filter === undefined) {
      filter = NOOP;
    }
    let boosters = fuzzy.boosters;
    if (boosters === undefined) {
      boosters = {};
    }
    items = [];
    const tmp = createSearchQuery(query);
    const guildsArray = GuildStore.getGuildsArray();
    for (const item10021 of guildsArray) {
      let tmp3 = item10021;
      if (filter(item10021)) {
        let name = tmp3.name;
        let toLocaleLowerCaseResult = name.toLocaleLowerCase();
        if (allowSnowflake) {
          if (query === tmp3.id) {
            let tmp14 = c46;
            if (tmp14 > 0) {
              let obj = { type: AutocompleterResultTypes.GUILD, record: tmp3, score: calculateScore(tmp15, boosters[tmp3.id]), comparator: tmp3.name, sortable: toLocaleLowerCaseResult };
              let push = items.push;
              let arr = push(obj);
            }
          }
        }
        items1 = [tmp];
        tmp14 = getBestScore(toLocaleLowerCaseResult, items1, flag, getRecordSearchNames(tmp3, toLocaleLowerCaseResult));
      }
      continue;
    }
    const sorted = items.sort(sortByMatchScoreDefault);
    if (items.length > limit) {
      items.length = limit;
    }
    return items;
  },
  queryDMChannels(limit) {
    let _undefined;
    let _undefined2;
    let c0;
    let c1;
    let recipients;
    let num = limit.limit;
    const query = limit.query;
    if (num === undefined) {
      num = 10;
    }
    let boosters = limit.boosters;
    if (boosters === undefined) {
      boosters = {};
    }
    c0 = undefined;
    importDefault = undefined;
    const privateChannelsVersion = ChannelStore.getPrivateChannelsVersion();
    const version = RelationshipStore.getVersion();
    ({ channelsByRecipientId: c0, recipientsById: c1, recipients } = closure_73(privateChannelsVersion, version, UserStore.getUserStoreVersion()));
    let obj = { query, members: recipients, limit: recipients.length, boosters };
    const tmp3 = closure_73(privateChannelsVersion, version, UserStore.getUserStoreVersion());
    items = [];
    const arr = queryMemberList(obj);
    const item = arr.forEach((record) => {
      let obj2;
      const value = _undefined.get(record.record.id);
      if (null != value) {
        const push = items.push;
        const obj = { type: AutocompleterResultTypes.DM, record: value, score: record.score, comparator: obj2.getUserTag(_undefined2.get(record.record.id)), sortable: record.sortable };
        obj2 = UserUtilsDefault;
        push(obj);
      }
    });
    const sorted = items.sort(sortByMatchScoreDefault);
    if (items.length > num) {
      items.length = num;
    }
    return items;
  },
  queryGroupDMs(fuzzy) {
    let limit;
    let obj12;
    let query;
    let regExp;
    let regExp1;
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let filter = fuzzy.filter;
    if (filter === undefined) {
      filter = NOOP;
    }
    let boosters = fuzzy.boosters;
    if (boosters === undefined) {
      boosters = {};
    }
    let obj;
    function normalizeName(toLocaleLowerCase) {
      const stripDiacritics = flag(obj[33]).stripDiacritics;
      flag(obj[33]);
      const normalizer = flag(obj[33]);
      return stripDiacritics(normalizer.normalize(toLocaleLowerCase.toLocaleLowerCase()));
    }
    const tmp = flag(obj[33]);
    let stripDiacritics = tmp.stripDiacritics;
    let normalizer = flag(obj[33]);
    const stripDiacriticsResult = stripDiacritics(normalizer.normalize(query.toLocaleLowerCase()));
    let obj2 = flag(obj[43]);
    const groupDMQueryTokens = obj2.getGroupDMQueryTokens(query, flag, normalizeName);
    obj = { exactQuery: regExp, containQuery: regExp1, queryLower: stripDiacriticsResult };
    const obj4 = normalizeName(obj[31]);
    regExp = new RegExp("^" + obj4.escape(stripDiacriticsResult), "i");
    const obj5 = normalizeName(obj[31]);
    regExp1 = new RegExp(obj5.escape(stripDiacriticsResult), "i");
    const obj6 = normalizeName(obj[37]);
    const memoizeResult = obj6.memoize((id) => {
      let tmp15;
      const user = UserStore.getUser(id);
      let username;
      if (user != null) {
        username = user.username;
      }
      items = [username, , ];
      obj = UserUtilsDefault;
      items[1] = obj.getGlobalName(user);
      items[2] = RelationshipStore.getNickname(id);
      const found = items.filter(GlobalUtils.isNotNullish);
      const mapped = found.map(normalizeName);
      let num = 0;
      if (null != user) {
        const tmp6 = mapped[Symbol.iterator]();
        while (tmp6 !== undefined) {
          let _Math = Math;
          let _Math2 = Math;
          num = Math.max(num, Math.min(5, getMatchValue(tmp9, obj, flag)));
          continue;
        }
      }
      const obj2 = { score: num, names: tmp15 };
      tmp15 = mapped;
      if (groupDMQueryTokens.length > 1) {
        items1 = [];
        const arraySpreadResult = HermesBuiltin.arraySpread(items1, mapped, 0);
        const nicknames = GuildMemberStore.getNicknames(id);
        HermesBuiltin.arraySpread(items1, nicknames.map(normalizeName), arraySpreadResult);
        tmp15 = items1;
      }
      return obj2;
    });
    let tmp6 = normalizeName(obj[37]);
    const tmp6Result = tmp6(ChannelStore.getMutablePrivateChannels());
    items = [];
    const iter = tmp6Result.values();
    const valueResult = iter.value();
    const iter2 = valueResult[Symbol.iterator]();
    const nextResult = iter2.next();
    while (iter2 !== undefined) {
      let tmp8 = nextResult;
      if (nextResult.isMultiUserDM()) {
        let tmp9 = nextResult;
        if (filter(tmp8)) {
          let tmp11 = obj;
          let obj9 = flag(obj[42]);
          let tmp12 = nextResult;
          let tmp13 = UserStore;
          let tmp14 = RelationshipStore;
          let channelName = obj9.computeChannelName(tmp8, UserStore, RelationshipStore);
          let toLocaleLowerCaseResult = channelName.toLocaleLowerCase();
          let tmp16 = flag(obj[33]);
          let stripDiacritics2 = tmp16.stripDiacritics;
          let normalizer2 = flag(obj[33]);
          let stripDiacritics2Result = stripDiacritics2(normalizer2.normalize(toLocaleLowerCaseResult));
          let tmp18 = stripDiacritics2Result;
          let score = getMatchValue(stripDiacritics2Result, obj, flag);
          items1 = [];
          let recipients = tmp8.recipients;
          for (const item10112 of recipients) {
            let memoizeResultResult = memoizeResult(item10112);
            let tmp23 = memoizeResultResult;
            if (memoizeResultResult.score > score) {
              score = tmp23.score;
            }
            let arr = items1.push(tmp23.names);
            continue;
          }
          let tmp29 = groupDMQueryTokens.length > 1;
          if (tmp29) {
            tmp29 = normalizeName(obj[43])(groupDMQueryTokens, items1);
          }
          if (tmp29) {
            let _Math = Math;
            score = Math.max(score, 8);
          }
          if (score > 0) {
            let obj3 = { type: AutocompleterResultTypes.GROUP_DM, record: tmp8, score: calculateScore(score, boosters[tmp8.id]), comparator: obj12.computeChannelName(tmp8, UserStore, RelationshipStore), sortable: tmp18 };
            let push = items.push;
            obj12 = flag(obj[42]);
            let arr2 = push(obj3);
          }
        }
      }
      continue;
    }
    const sorted = items.sort(normalizeName(obj[35]));
    if (items.length > limit) {
      items.length = limit;
    }
    return items;
  },
  queryApplications(limit) {
    let num = limit.limit;
    const query = limit.query;
    if (num === undefined) {
      num = 10;
    }
    let flag = limit.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let filter = limit.filter;
    if (filter === undefined) {
      filter = NOOP;
    }
    items = [];
    const tmp = createSearchQuery(query);
    const tmp2 = LAUNCHABLE_APPLICATIONS();
    for (const item10018 of tmp2) {
      let application = item10018.application;
      let tmp3 = application;
      if (filter(application)) {
        let name = tmp3.name;
        let toLocaleLowerCaseResult = name.toLocaleLowerCase();
        items1 = [tmp];
        let tmp6 = toLocaleLowerCaseResult;
        let tmp12 = getBestScore(toLocaleLowerCaseResult, items1, flag, getRecordSearchNames(tmp3, toLocaleLowerCaseResult));
        if (tmp12 > 0) {
          let obj = { type: AutocompleterResultTypes.APPLICATION, record: tmp3, score: tmp13, comparator: tmp3.name, sortable: tmp6 };
          let arr = items.push(obj);
        }
      }
      continue;
    }
    const sorted = items.sort(sortByMatchScoreDefault);
    if (items.length > num) {
      items.length = num;
    }
    return items;
  },
  queryInAppNavigations(fuzzy) {
    let limit;
    let query;
    let regExp;
    let regExp1;
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    const toLocaleLowerCaseResult = query.toLocaleLowerCase();
    const obj = { exactQuery: regExp, containQuery: regExp1, queryLower: toLocaleLowerCaseResult };
    const obj2 = RegexUtilsDefault;
    regExp = new RegExp("^" + obj2.escape(toLocaleLowerCaseResult), "i");
    const obj3 = RegexUtilsDefault;
    regExp1 = new RegExp(obj3.escape(toLocaleLowerCaseResult), "i");
    const obj4 = {};
    const SHOP = metroRequire.SHOP;
    const intl = intl13.intl;
    items = [intl.string(intl13.t.pWG4ze)];
    obj4[SHOP] = items;
    const SHOP_ORBS_TAB = metroRequire.SHOP_ORBS_TAB;
    const intl2 = intl13.intl;
    items1 = [intl2.string(intl13.t.ElYQFS), , ];
    const intl3 = intl13.intl;
    items1[1] = intl3.string(intl13.t.pWG4ze);
    const intl4 = intl13.intl;
    items1[2] = intl4.string(intl13.t.fG3RIg);
    obj4[SHOP_ORBS_TAB] = items1;
    const QUEST_ORBS = metroRequire.QUEST_ORBS;
    const intl5 = intl13.intl;
    const items2 = [intl5.string(intl13.t.ElYQFS), , ];
    const intl6 = intl13.intl;
    items2[1] = intl6.string(intl13.t["v/R2aC"]);
    const intl7 = intl13.intl;
    items2[2] = intl7.string(intl13.t.qQR4tn);
    obj4[QUEST_ORBS] = items2;
    const NITRO_HOME = metroRequire.NITRO_HOME;
    const intl8 = intl13.intl;
    const items3 = [intl8.string(intl13.t.Ipxkog)];
    obj4[NITRO_HOME] = items3;
    const QUEST_HOME = metroRequire.QUEST_HOME;
    const intl9 = intl13.intl;
    const items4 = [intl9.string(intl13.t.JALI2K)];
    obj4[QUEST_HOME] = items4;
    const APPS_HOME = metroRequire.APPS_HOME;
    const intl10 = intl13.intl;
    const items5 = [intl10.string(intl13.t.PHjkRE), ];
    const intl11 = intl13.intl;
    items5[1] = intl11.string(intl13.t.AKcFUj);
    obj4[APPS_HOME] = items5;
    const SETTINGS = metroRequire.SETTINGS;
    const intl12 = intl13.intl;
    const items6 = [intl12.string(intl13.t["3D5yo/"])];
    obj4[SETTINGS] = items6;
    const items7 = [];
    for (const key10169 in obj4) {
      let tmp25 = metroRequire[key10169];
      let tmp26 = obj4[tmp25];
      if (null == tmp26) {
        continue;
      } else {
        let num = 0;
        let tmp4 = null;
        for (const item10175 of tmp26) {
          let toLocaleLowerCaseResult1 = item10175.toLocaleLowerCase();
          let tmp10 = getMatchValue(toLocaleLowerCaseResult1, obj, flag);
          if (tmp10 > num) {
            num = tmp10;
            tmp4 = toLocaleLowerCaseResult1;
          }
          continue;
        }
        let tmp14 = num > 0;
        if (tmp14) {
          tmp14 = null != tmp4;
        }
        if (!tmp14) {
          continue;
        } else {
          let obj5 = { type: AutocompleterResultTypes.IN_APP_NAVIGATION, record: hasOwnProperty.fromType(tmp25), score: calculateScore(num), comparator: tmp4, sortable: tmp4 };
          let push = items7.push;
          let arr = push(obj5);
          continue;
        }
        continue;
      }
      continue;
    }
    const sorted = items7.sort(sortByMatchScoreDefault);
    if (items7.length > limit) {
      items7.length = limit;
    }
    return items7;
  },
  querySKUs(fuzzy) {
    let limit;
    let query;
    let regExp;
    let regExp1;
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let filter = fuzzy.filter;
    if (filter === undefined) {
      filter = NOOP;
    }
    const toLocaleLowerCaseResult = query.toLocaleLowerCase();
    const obj = { exactQuery: regExp, containQuery: regExp1, queryLower: toLocaleLowerCaseResult };
    const obj2 = RegexUtilsDefault;
    regExp = new RegExp("^" + obj2.escape(toLocaleLowerCaseResult), "i");
    const obj3 = RegexUtilsDefault;
    regExp1 = new RegExp(obj3.escape(toLocaleLowerCaseResult), "i");
    const tmp4 = _modDef12;
    const tmp4Result = tmp4(SKUStore.getSKUs());
    items = [];
    const iter = tmp4Result.values();
    const valueResult = iter.value();
    const iter2 = valueResult[Symbol.iterator]();
    const nextResult = iter2.next();
    while (iter2 !== undefined) {
      let tmp7 = nextResult;
      if (nextResult.type === constants4.DURABLE_PRIMARY) {
        if (filter(tmp7)) {
          let name = tmp7.name;
          let toLocaleLowerCaseResult1 = name.toLocaleLowerCase();
          let tmp12 = toLocaleLowerCaseResult1;
          let tmp14 = getMatchValue(toLocaleLowerCaseResult1, obj, flag);
          if (tmp14 > 0) {
            let obj4 = { type: AutocompleterResultTypes.SKU, record: tmp7, score: tmp15, comparator: tmp7.name, sortable: tmp12 };
            let arr = items.push(obj4);
          }
        }
      }
      continue;
    }
    const sorted = items.sort(sortByMatchScoreDefault);
    if (items.length > limit) {
      items.length = limit;
    }
    return items;
  },
  getRecentlyTalked(channelId1, maxResults) {
    const channel = ChannelStore.getChannel(channelId1);
    if (null != channelId1) {
      if (null != channel) {
        const tmp6 = _modDef12;
        const messages = MessageStore.getMessages(channelId1);
        const tmp6Result = tmp6(messages.toArray());
        const reversed = tmp6Result.reverse();
        const uniqByResult = reversed.uniqBy(f93834);
        const mapped = uniqByResult.map(f93835);
        const found = mapped.filter((isNonUserBot) => {
          if (null == isNonUserBot) {
            return false;
          } else if (isNonUserBot.isNonUserBot()) {
            return false;
          } else {
            const guildId = channel.getGuildId();
            let tmp3 = null == guildId;
            if (!tmp3) {
              const member = GuildMemberStore.getMember(guildId, isNonUserBot.id);
              let joinedAt;
              if (member != null) {
                joinedAt = member.joinedAt;
              }
              tmp3 = null != joinedAt && !member.isPending;
            }
            return tmp3;
          }
        });
        const mapped1 = found.map((id) => {
          let nick;
          const guildId = channel.getGuildId();
          let member = null;
          if (null != guildId) {
            member = GuildMemberStore.getMember(guildId, id.id);
          }
          const obj = { type: AutocompleterResultTypes.USER, record: id, score: 0, comparator: nick };
          nick = undefined;
          if (member != null) {
            nick = member.nick;
          }
          if (nick == null) {
            const obj2 = UserUtilsDefault;
            nick = obj2.getName(id);
          }
          return obj;
        });
        const iter = mapped1.take(maxResults);
        iter.value();
      }
      return [];
    }
  },
  queryMentionResults(canMentionEveryone) {
    let allowSnowflake;
    let channel;
    let query;
    let request;
    ({ query, channel } = canMentionEveryone);
    let flag = canMentionEveryone.canMentionEveryone;
    if (flag === undefined) {
      flag = false;
    }
    let flag2 = canMentionEveryone.canMentionHere;
    if (flag2 === undefined) {
      flag2 = true;
    }
    let flag3 = canMentionEveryone.canMentionUsers;
    if (flag3 === undefined) {
      flag3 = true;
    }
    let flag4 = canMentionEveryone.canMentionRoles;
    if (flag4 === undefined) {
      flag4 = true;
    }
    let flag5 = canMentionEveryone.canMentionOtherGlobals;
    if (flag5 === undefined) {
      flag5 = true;
    }
    let flag6 = canMentionEveryone.includeAllGuildUsers;
    if (flag6 === undefined) {
      flag6 = false;
    }
    let flag7 = canMentionEveryone.includeNonMentionableRoles;
    if (flag7 === undefined) {
      flag7 = false;
    }
    let flag8 = canMentionEveryone.checkRecentlyTalkedOnEmptyQuery;
    if (flag8 === undefined) {
      flag8 = true;
    }
    let limit = canMentionEveryone.limit;
    if (limit === undefined) {
      limit = closure_42;
    }
    ({ allowSnowflake, request } = canMentionEveryone);
    if (allowSnowflake === undefined) {
      allowSnowflake = false;
    }
    let users;
    let closure_7;
    let formatted;
    let c9;
    let substr;
    let guildId;
    let globals;
    if (flag3) {
      const self = this;
      if (flag6) {
        let queryGuildUsersResult;
        if (null != channel.guild_id) {
          let obj2 = { guildId: channel.guild_id, query, limit, checkRecentlyTalkedOnEmptyQuery: flag8, request, allowSnowflake };
          queryGuildUsersResult = self.queryGuildUsers(obj2);
        }
        users = queryGuildUsersResult.map((record) => {
          record = record.record;
          const obj = { user: record, score: record.score, comparator: record.comparator, nick: GuildMemberStore.getNick(channel.guild_id, record.id), status: PresenceStore.getStatus(record.id) };
          return obj;
        });
      }
      let obj = { channelId: channel.id, query, limit, checkRecentlyTalkedOnEmptyQuery: flag8, allowSnowflake };
      queryGuildUsersResult = self.queryChannelUsers(obj);
    } else {
      users = [];
    }
    closure_7 = users.length;
    formatted = query.toLowerCase();
    let tmp4 = channel;
    let tmp5 = flag7;
    let normalizer = channel(flag7[33]);
    let normalizeResult = normalizer.normalize(query.toLocaleLowerCase());
    c9 = normalizeResult;
    items = [];
    substr = items;
    let roles = items;
    if (closure_7 < limit) {
      roles = items;
      if (flag4) {
        guildId = channel.getGuildId();
        const tmp9 = GuildStore;
        const guild = GuildStore.getGuild(guildId);
        let tmp11 = null;
        roles = items;
        if (null != guild) {
          const tmp35 = flag(tmp5[37]);
          const tmp35Result = tmp35(GuildRoleStore.getSortedRoles(guild.id));
          const iter = tmp35Result.filter((item) => {
            let id;
            let mentionable;
            let name;
            let tmp7;
            let tmp8;
            let variants;
            ({ mentionable, name, id } = item);
            const toLocaleLowerCaseResult = name.toLocaleLowerCase();
            const value = weakMap.get(item);
            let name1;
            const obj = weakMap;
            if (value != null) {
              name1 = value.name;
            }
            if (name1 === toLocaleLowerCaseResult) {
              variants = value.variants;
            } else {
              const obj4 = StringUtils;
              const stripDiacriticsResult = obj4.stripDiacritics(toLocaleLowerCaseResult);
              variants = [stripDiacriticsResult, ];
              let normalizeResult = stripDiacriticsResult;
              const obj5 = /^[ -~]*$/;
              const tmp20 = require;
              if (!obj5.test(stripDiacriticsResult)) {
                const normalizer = tmp20(2162);
                normalizeResult = normalizer.normalize(stripDiacriticsResult);
              }
              variants[1] = normalizeResult;
              const obj2 = { name: toLocaleLowerCaseResult, variants };
              const result = obj.set(item, obj2);
            }
            [tmp7, tmp8] = variants;
            _slicedToArray(variants, 2);
            if (!mentionable) {
              mentionable = flag;
            }
            if (!mentionable) {
              mentionable = flag7;
            }
            if (mentionable) {
              const tmp11 = fuzzysearchDefault;
              let tmp13 = tmp11(formatted, name.toLowerCase()) || tmp9(6798)(tmp12, tmp7);
              if (!tmp13) {
                tmp13 = tmp8 !== tmp7 && tmp9(6798)(c9, tmp8);
                const tmp14 = tmp8 !== tmp7 && tmp9(6798)(c9, tmp8);
              }
              if (!tmp13) {
                tmp13 = allowSnowflake && formatted === id;
              }
              mentionable = tmp13;
            }
            if (mentionable) {
              const obj3 = SnowflakeUtilsDefault;
              mentionable = id !== obj3.castGuildIdAsEveryoneGuildRoleId(guildId);
            }
            return mentionable;
          });
          const valueResult = iter.value();
          let obj3 = { keys: ["name"] };
          const tmp4Result = tmp4(tmp5[46]);
          let obj4 = { keys: items1 };
          items1 = [
            (name) => {
                    let variants;
                    name = name.name;
                    const toLocaleLowerCaseResult = name.toLocaleLowerCase();
                    const value = weakMap.get(name);
                    let name1;
                    const obj = weakMap;
                    if (value != null) {
                      name1 = value.name;
                    }
                    if (name1 === toLocaleLowerCaseResult) {
                      variants = value.variants;
                    } else {
                      const obj3 = channel(flag7[33]);
                      const stripDiacriticsResult = obj3.stripDiacritics(toLocaleLowerCaseResult);
                      variants = [stripDiacriticsResult, ];
                      let normalizeResult = stripDiacriticsResult;
                      const obj4 = /^[ -~]*$/;
                      const tmp6 = channel;
                      const tmp7 = flag7;
                      if (!obj4.test(stripDiacriticsResult)) {
                        const normalizer = tmp6(tmp7[33]);
                        normalizeResult = normalizer.normalize(stripDiacriticsResult);
                      }
                      variants[1] = normalizeResult;
                      const obj2 = { name: toLocaleLowerCaseResult, variants };
                      const result = obj.set(name, obj2);
                    }
                    return variants[1];
                  }
          ];
          const matchSorterResult = tmp4Result.matchSorter(valueResult, query, obj3);
          const tmp4Result2 = tmp4(tmp5[46]);
          const items2 = [];
          const matchSorterResult1 = tmp4Result2.matchSorter(valueResult, normalizeResult, obj4);
          const uniq = flag(tmp5[37]).uniq;
          flag(tmp5[37]);
          HermesBuiltin.arraySpread(items2, matchSorterResult1, HermesBuiltin.arraySpread(items2, matchSorterResult, 0));
          const uniqResult = uniq(items2);
          substr = uniqResult.slice(0, limit - closure_7);
          closure_7 = closure_7 + substr.length;
          roles = substr;
        }
      }
    }
    globals = [];
    let tmp13 = !channel.isPrivate() && flag && flag4;
    channel.isPrivate();
    if (tmp13) {
      let tmp14 = closure_7;
      let tmp17Result = closure_7 < limit;
      if (tmp17Result) {
        const tmp17 = flag(tmp5[32]);
        tmp17Result = tmp17(formatted, MENTION_EVERYONE().test);
      }
      if (tmp17Result) {
        let arr = globals.push(MENTION_EVERYONE());
        closure_7 = closure_7 + 1;
      }
      if (flag2) {
        flag2 = closure_7 < limit;
      }
      if (flag2) {
        const tmp24 = flag(tmp5[32]);
        flag2 = tmp24(formatted, MENTION_HERE().test);
      }
      if (flag2) {
        let arr2 = globals.push(MENTION_HERE());
        closure_7 = closure_7 + 1;
      }
    }
    function maybePushOtherGlobal(test) {
      const tmp = flag5 && null != test;
      if (tmp) {
        let tmp5 = closure_7 < limit;
        const tmp4 = limit;
        if (!tmp5) {
          tmp5 = 0 === formatted.length;
        }
        if (tmp5) {
          tmp5 = fuzzysearchDefault(formatted, test.test);
        }
        if (!tmp5) {
          tmp5 = formatted === test.test;
        }
        if (tmp5) {
          if (closure_7 >= tmp4) {
            const arr = substr;
            if (substr.length > 0) {
              arr.pop();
            } else {
              const arr2 = users;
              if (users.length > 0) {
                arr2.pop();
              }
            }
          }
          globals.push(test);
          closure_7 = closure_7 + 1;
        }
      }
    }
    const IncludeGameMentionsInAutocomplete = tmp4(tmp5[47]).IncludeGameMentionsInAutocomplete;
    if (IncludeGameMentionsInAutocomplete.getSetting()) {
      let tmp30;
      if (MENTION_GAME != null) {
        tmp30 = MENTION_GAME();
      }
      maybePushOtherGlobal(tmp30);
    }
    let tmp32;
    if (MENTION_TIMESTAMP != null) {
      tmp32 = MENTION_TIMESTAMP();
    }
    maybePushOtherGlobal(tmp32);
    return { users, globals, roles };
  },
  queryGuildMentionResults(canMentionUsers) {
    let canMentionEveryone;
    let guildId;
    let query;
    let status;
    let users;
    ({ query, guildId, canMentionEveryone } = canMentionUsers);
    if (canMentionEveryone === undefined) {
      canMentionEveryone = false;
    }
    let flag = canMentionUsers.canMentionUsers;
    if (flag === undefined) {
      flag = true;
    }
    let flag2 = canMentionUsers.canMentionRoles;
    if (flag2 === undefined) {
      flag2 = true;
    }
    let flag3 = canMentionUsers.canMentionNonMentionableRoles;
    if (flag3 === undefined) {
      flag3 = false;
    }
    let formatted;
    let roles;
    if (flag) {
      const self = this;
      let obj = { guildId, query };
      const queryGuildUsersResult = this.queryGuildUsers(obj);
      users = queryGuildUsersResult.map((record) => {
        const obj = { status: status.getStatus(record.record.id) };
        merged = Object.assign(record);
        return obj;
      });
    } else {
      users = [];
    }
    formatted = query.toLowerCase();
    roles = [];
    let sum = length;
    if (users.length < closure_42) {
      sum = length;
      if (flag2) {
        let tmp4 = GuildStore;
        const guild = GuildStore.getGuild(guildId);
        sum = length;
        if (null != guild) {
          const tmp9 = flag3(roles[37]);
          const tmp9Result = tmp9(GuildRoleStore.getSortedRoles(guild.id));
          const found = tmp9Result.filter((mentionable) => {
            let tmp = mentionable.mentionable || canMentionEveryone || flag3;
            if (tmp) {
              const str = mentionable.name;
              const tmp4 = fuzzysearchDefault;
              tmp = tmp4(formatted, str.toLowerCase());
            }
            if (tmp) {
              tmp = !isEveryoneRole(mentionable);
            }
            return tmp;
          });
          const takeResult = found.take(closure_42 - users.length);
          const item = takeResult.forEach((item) => {
            roles.push(item);
          });
          sum = length + roles.length;
        }
      }
    }
    if (canMentionEveryone) {
      canMentionEveryone = flag2;
    }
    const globals = [];
    if (canMentionEveryone) {
      let tmp15Result = sum < tmp2;
      if (tmp15Result) {
        const tmp15 = flag3(roles[32]);
        tmp15Result = tmp15(formatted, MENTION_EVERYONE().test);
      }
      let sum1 = sum;
      if (tmp15Result) {
        globals.push(MENTION_EVERYONE());
        sum1 = sum + 1;
      }
      let tmp23Result = sum1 < tmp2;
      if (tmp23Result) {
        const tmp23 = flag3(roles[32]);
        tmp23Result = tmp23(formatted, MENTION_HERE().test);
      }
      if (tmp23Result) {
        globals.push(MENTION_HERE());
      }
    }
    return { users, globals, roles };
  },
  queryChoice(choices) {
    let limit;
    let query;
    let queryLower;
    ({ query, limit } = choices);
    choices = choices.choices;
    if (limit === undefined) {
      limit = 10;
    }
    let flag = choices.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let regExp1;
    const toLocaleLowerCaseResult = query.toLocaleLowerCase();
    importDefault = toLocaleLowerCaseResult;
    let obj = require("RegexUtils");
    const regExp = new RegExp("^" + obj.escape(toLocaleLowerCaseResult), "i");
    let obj2 = require("RegexUtils");
    regExp1 = new RegExp(obj2.escape(toLocaleLowerCaseResult), "i");
    const arr = require("module_12")(choices);
    const mapped = arr.map((displayName, originalIndex) => {
      displayName = displayName.displayName;
      const obj = { exactQuery: regExp, containQuery: regExp1, queryLower };
      const tmp = getMatchValue(displayName.toLocaleLowerCase(), obj, flag);
      let tmp2 = null;
      if (tmp > 0) {
        tmp2 = { choice: displayName, score: tmp, originalIndex };
        const obj2 = { choice: displayName, score: tmp, originalIndex };
      }
      return tmp2;
    });
    const found = mapped.filter(flag(regExp1[39]).isNotNullish);
    const sortByResult = found.sortBy((score) => -1 * score.score);
    let iter = sortByResult;
    if (null !== limit) {
      iter = sortByResult.take(limit);
    }
    return iter.value();
  },
  queryStaticRouteChannels(arg0) {
    let guild;
    let intl;
    let intl2;
    let intl3;
    let query;
    let regExp;
    let regExp1;
    ({ query, guild } = arg0);
    const toLocaleLowerCaseResult = query.toLocaleLowerCase();
    const obj = { exactQuery: regExp, containQuery: regExp1, queryLower: toLocaleLowerCaseResult };
    const obj2 = RegexUtilsDefault;
    regExp = new RegExp("^" + obj2.escape(toLocaleLowerCaseResult), "i");
    const obj3 = RegexUtilsDefault;
    regExp1 = new RegExp(obj3.escape(toLocaleLowerCaseResult), "i");
    const obj4 = OnboardingHomeUtils;
    let canSeeOnboardingHomeResult = obj4.canSeeOnboardingHome(guild.id);
    if (canSeeOnboardingHomeResult) {
      const features = guild.features;
      canSeeOnboardingHomeResult = !features.has(constants3.HUB);
    }
    const features2 = guild.features;
    const hasItem = features2.has(constants3.COMMUNITY);
    const tmp5Result = useGuildOnboardingAvailable;
    let result = tmp5Result.isGuildOnboardingAvailable(guild);
    const tmp8 = constants3;
    if (result) {
      const features3 = guild.features;
      result = features3.has(tmp8.COMMUNITY);
    }
    const obj5 = { id: StaticChannelId.SERVER_GUIDE, name: intl.string(intl13.t.VbpLyU) };
    intl = tmp5(1114).intl;
    items = [obj5, , ];
    const obj6 = { id: StaticChannelId.CHANNEL_BROWSER, name: intl2.string(intl13.t.et6wav) };
    intl2 = tmp5(1114).intl;
    items[1] = obj6;
    const obj7 = { id: StaticChannelId.CUSTOMIZE_COMMUNITY, name: intl3.string(intl13.t.h9mGOP) };
    intl3 = tmp5(1114).intl;
    items[2] = obj7;
    items1 = [];
    const iter = items[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp12 = nextResult;
      let tmp14 = StaticChannelId;
      if (nextResult.id !== StaticChannelId.SERVER_GUIDE) {
        if (tmp12.id !== tmp14.CHANNEL_BROWSER) {
          if (tmp12.id !== tmp14.CUSTOMIZE_COMMUNITY) {
            let name = tmp12.name;
            if (getMatchValue(name.toLocaleLowerCase(), obj, false) > 0) {
              let obj8 = { id: null, name: null, type: ChannelTypes.UNKNOWN, guild_id: guild.id };
              ({ id: obj9.id, name: obj9.name } = tmp12);
              let self = this;
              let self2 = this;
              let push = items1.push;
              let tmp25 = new closure_19(obj8);
              let arr = push(tmp25);
            }
          }
        }
      }
      continue;
    }
    return items1;
  },
  queryChannelResults(query) {
    let channel;
    let queryChannelsResult;
    let type;
    ({ channel, type } = query);
    query = query.query;
    if (type === undefined) {
      type = GUILD_SELECTABLE_CHANNELS_KEY;
    }
    const channelTypes = query.channelTypes;
    let obj = { channels: queryChannelsResult.map((record) => record.record) };
    const obj2 = {
      query,
      guildId: channel.getGuildId(),
      limit: "DARK",
      fuzzy: "JSON",
      filter(type) {
        let hasItem = null == channelTypes;
        const obj = channelTypes;
        if (!hasItem) {
          hasItem = obj.includes(type.type);
        }
        return hasItem;
      },
      type,
      allowEmptyQueries: "Lithuanian"
    };
    queryChannelsResult = this.queryChannels(obj2);
    return obj;
  },
  queryApplicationCommandChannelResults(limit) {
    let channel;
    let channelTypes;
    const self = this;
    ({ channel, channelTypes } = limit);
    limit = limit.limit;
    const query = limit.query;
    if (limit === undefined) {
      limit = closure_42;
    }
    if (null == channel.guild_id) {
      items = [];
      const tmp11 = null == channelTypes || channelTypes.includes(channel.type);
      if (tmp11) {
        items.push(channel);
      }
      return { channels: items };
    } else {
      items1 = [];
      for (const item10012 of items) {
        let obj = {
          query,
          guildId: channel.guild_id,
          limit,
          fuzzy: true,
          filter(type) {
                let hasItem = null == channelTypes;
                const obj = channelTypes;
                if (!hasItem) {
                  hasItem = obj.includes(type.type);
                }
                return hasItem;
              },
          type: item10012,
          allowEmptyQueries: true,
          requireVocalConnectAccess: false,
          allowSnowflake: tmp
        };
        items1 = items1.concat(self.queryChannels(obj));
        continue;
      }
      const found = items1.filter((record) => "null" !== record.record.id);
      let sorted = found.sort(compareChannelsByScoreAndPositionDefault);
      const tmp7 = null != limit && sorted.length > limit;
      if (tmp7) {
        sorted = sorted.slice(0, limit);
      }
      const obj3 = { channels: sorted.map((record) => record.record) };
      return obj3;
    }
  },
  queryChoiceResults(query) {
    let queryChoiceResult;
    const obj = { choices: queryChoiceResult.map((choice) => choice.choice) };
    const obj2 = { query: query.query, choices: query.choices, limit: null };
    queryChoiceResult = this.queryChoice(obj2);
    return obj;
  },
  queryEmojiResults(maxCount) {
    let channel;
    let intention;
    let query;
    maxCount = maxCount.maxCount;
    ({ query, channel, intention } = maxCount);
    if (maxCount === undefined) {
      maxCount = closure_42;
    }
    const matchComparator = maxCount.matchComparator;
    const FrecencyUserSettingsActionCreators = UserSettingsProtoActionCreators.FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
    const obj = { emojis: EmojiStore.searchWithoutFetchingLatest({ channel, query, count: maxCount, intention, matchComparator }) };
    return obj;
  },
  queryStickers(items, arg1, items1) {
    let closure_3;
    let nextResult;
    let nextResult1;
    let flag = arg1;
    if (arg1 === undefined) {
      flag = true;
    }
    let tmp = items1;
    if (items1 === undefined) {
      items = [null, NOOP];
      tmp = items;
    }
    [importDefault, ] = tmp;
    let closure_6;
    dependencyMap = UserStore.getCurrentUser();
    set = new Set();
    items1 = [];
    let closure_5 = items1;
    const FrecencyUserSettingsActionCreators = flag(5231).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
    function _loop2() {
      let obj = closure_6;
      if ("" === closure_6) {
        let num = 1;
        return 1;
      } else {
        const toLocaleLowerCaseResult = obj.toLocaleLowerCase();
        flag = toLocaleLowerCaseResult;
        let obj2 = flag(closure_3[33]);
        const stripDiacriticsResult = obj2.stripDiacritics(toLocaleLowerCaseResult);
        const _RegExp = RegExp;
        const _HermesInternal = HermesInternal;
        const self = this;
        const self2 = this;
        const obj3 = require("RegexUtils");
        const regExp = new RegExp("^" + obj3.escape(stripDiacriticsResult), "i");
        let tmp8 = regExp;
        const _RegExp2 = RegExp;
        const _HermesInternal2 = HermesInternal;
        const self3 = this;
        const self4 = this;
        const obj4 = require("RegexUtils");
        const regExp1 = new RegExp("" + obj4.escape(stripDiacriticsResult), "i");
        let tmp10 = regExp1;
        let tmp11 = StickersStore;
        const stickerMetadataArrays = StickersStore.getStickerMetadataArrays();
        let item = stickerMetadataArrays.forEach((arr) => {
          let regex;
          let regex2;
          const item = arr.forEach((item, index) => {
            let num = 0;
            let tmp = null;
            const stickerById = StickersStore.getStickerById(index);
            if (null != stickerById) {
              const obj2 = flag(closure_3[52]);
              if (regExp1(stickerById, obj2.getStickerSendability(stickerById, closure_2_3, regExp))) {
                const iter = item[Symbol.iterator]();
                const iter2 = iter.next();
                while (iter !== undefined) {
                  let type = iter2.type;
                  let tmp7 = type;
                  let value = iter2.value;
                  let tmp9 = getPriorityForStickerMetadataType(type);
                  let num4 = 0;
                  let tmp12 = closure_1_0;
                  if (flag) {
                    if (value === tmp12) {
                      num4 = closure_3_46 * tmp9;
                    } else if (regex.test(value)) {
                      num4 = 7 * tmp9;
                    } else {
                      let tmp15 = flag;
                      let tmp17 = closure_3;
                      let tmp18 = tmp7 !== flag(closure_3[36]).StickerMetadataTypes.GUILD_NAME;
                      if (tmp18) {
                        tmp18 = tmp7 !== tmp15(tmp17[36]).StickerMetadataTypes.PACK_NAME;
                      }
                      if (tmp18) {
                        tmp18 = tmp7 !== tmp15(tmp17[36]).StickerMetadataTypes.STICKER_NAME;
                      }
                      if (!tmp18) {
                        tmp18 = !regex2.test(value);
                      }
                      if (!tmp18) {
                        num4 = 5 * tmp9;
                      }
                    }
                  } else if (value === tmp12) {
                    num4 = closure_3_46 * tmp9;
                    tmp = value;
                  }
                  if (num4 > num) {
                    num = num4;
                    tmp = value;
                  }
                  continue;
                }
                const stickerFrecencyWithoutFetchingLatest = StickersPersistedStore.stickerFrecencyWithoutFetchingLatest;
                const score = stickerFrecencyWithoutFetchingLatest.getScore(index);
                if (null != score) {
                  num = num * (score / 100);
                }
                const tmp37 = num > 0 && null != tmp && !set.has(stickerById.id);
                if (tmp37) {
                  set.add(stickerById.id);
                  const obj = { sticker: stickerById, comparator: tmp, score: num };
                  closure_2_5.push(obj);
                }
              }
            }
          });
        });
      }
    }
    let iter2 = items[Symbol.iterator]();
    while (iter2 !== undefined) {
      closure_6 = iter2.next();
      let _loop2Result = _loop2();
      continue;
    }
    let obj = _modDef12(items1);
    const iter3 = obj.sortBy((score) => -1 * score.score);
    let valueResult = iter3.value();
    closure_5 = valueResult;
    if (0 === valueResult.length) {
      let tmp11 = closure_49;
      closure_5 = closure_49;
      valueResult = closure_49;
    }
    return valueResult;
  },
  querySoundmoji(arg0, channel) {
    _require = channel;
    const currentUser = UserStore.getCurrentUser();
    const isFetchingResult = SoundboardStore.isFetching();
    const tmp3 = !isFetchingResult && !SoundboardStore.hasFetchedAllSounds();
    if (tmp3) {
      const obj2 = require("SoundboardActionCreators");
      const result = obj2.maybeFetchSoundboardSounds();
    }
    const FrecencyUserSettingsActionCreators = require("UserSettingsProtoActionCreators").FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
    const sounds = obj.getSounds();
    const fromResult = from(sounds.values());
    const reduced = fromResult.reduce((acc, arr) => {
      const item = arr.forEach((item) => {
        let guild_id;
        const tmp = isSoundValidDefault;
        if (acc != null) {
          guild_id = tmp2.guild_id;
        }
        let id;
        if (acc != null) {
          id = tmp2.id;
        }
        if (tmp(item, guild_id, id)) {
          acc.push(item);
        }
      });
      return acc;
    }, []);
    const obj4 = require("searchSounds");
    return obj4.searchSounds(arg0, reduced, currentUser, channel);
  },
  matchSentinel(arg0, arg1, arg2) {
    const isMatch = re48.test(arg1);
    return !isMatch && arg0 === arg2;
  },
  hasSameRoleAsUsername(getGuildId, user) {
    if (user.hasUniqueUsername()) {
      const guild = GuildStore.getGuild(getGuildId.getGuildId());
      if (null != guild) {
        let sortedRoles = GuildRoleStore.getSortedRoles(guild.id);
      } else {
        sortedRoles = [];
      }
      for (const item10019 of sortedRoles) {
        let str = item10019.name;
        let username = user.username;
        if (username.startsWith(str.toLowerCase())) {
          obj.return();
          let flag2 = true;
          return true;
        }
      }
      return false;
    } else {
      return false;
    }
  },
  queryMemberList
};
let result = size.fileFinishedImporting("utils/AutocompleteUtils.tsx");

export default obj;
export const WHITESPACE_REGEX = tmp7;
export { calculateScore };
export function getGameProfileMatchTier(name, arg1, index) {
  let num2;
  const toLocaleLowerCaseResult = name.toLocaleLowerCase();
  if (toLocaleLowerCaseResult === arg1) {
    num2 = c46;
  } else {
    num2 = 7;
    if (!toLocaleLowerCaseResult.startsWith(arg1)) {
      const _Math = Math;
      num2 = Math.max(1, 7 - index);
    }
  }
  return num2;
}
export function getBoosterMap(USER) {
  return merged.get(USER);
}
export const COMMAND_SUPPORTED_CHANNEL_TYPE_KEYS = items;
