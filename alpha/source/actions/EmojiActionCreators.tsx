// Module ID: 11149
// Function ID: 11150
// Name: EmojiActionCreators
// Dependencies: [5, 5189, 6118, 5193, 5816, 6099, 1071, 1081, 5621, 5071, 1228, 572, 1287, 6613, 5249, 1113, 5916, 5188, 1257, 6123, 12, 5669, 2]
// Exports: deleteEmoji, favoriteEmoji, fetchEmoji, getFavoriteEmojiNameOrId, reorderFavoriteEmoji, setDiversityColor, unfavoriteEmoji, updateEmoji, uploadEmoji

// Module 11149 (EmojiActionCreators)
import _modDef12 from "module_12" /* 12 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl3 from "intl" /* 1113 */;
import wrappers from "wrappers" /* 1228 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import UnicodeEmojisDefault from "UnicodeEmojis" /* 5188 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5621 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5669 */;
import dedupeEmojisByNameOrIdDefault from "dedupeEmojisByNameOrId" /* 6123 */;
import InlineUploaderDefault from "InlineUploader" /* 6613 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import module_5189 from "module_5189" /* 5189 */;
import EmojiStore from "EmojiStore" /* 6118 */;
import EmojiPackStore from "EmojiPackStore" /* 5193 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5816 */;
import GuildAvailabilityStore from "GuildAvailabilityStore" /* 6099 */;
import Constants from "Constants" /* 1071 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c5, c6, closure_3, customEmojiById, emojis;

let c10;
let c9;
let closure_12;
let unpackModuleId;
const f100614 = (item) => {
  customEmojiById = customEmojiById.getCustomEmojiById(item);
  if (customEmojiById == null) {
    customEmojiById = emoji.getEmoji(item);
  }
  if (customEmojiById == null) {
    obj = closure_1_1(closure_1_2[17]);
    customEmojiById = obj.getByName(item);
  }
  return customEmojiById;
};
let obj = function _updateEmoji() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let c0;
    let c1;
    let c2;
    let c3;
    let obj5;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        let name;
        let roles;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            c0 = undefined;
            c1 = undefined;
            name = undefined;
            roles = undefined;
            ({ guildId: c0, emojiId: c1, name: c2, roles: c3 } = closure_0);
            c5 = 1;
            c6 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            c4 = 1;
            const HTTP = closure_130_0(closure_130_2[12]).HTTP;
            const request = { url: closure_130_10.GUILD_EMOJI(c0, c1), body: obj5, oldFormErrors: true, rejectWithError: true };
            const patch = HTTP.patch;
            obj5 = { name, roles };
            c5 = 3;
            c6 = 1;
            const obj6 = { value: patch(request), done: false };
            return obj6;
          }
        } else if (2 === c5) {
          c4 = 0;
          let closure_4 = closure_3;
          const self2 = this;
          const self = this;
          const tmp12 = new closure_130_1(closure_130_2[16])(closure_4);
          throw tmp12;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c4 = 0;
          c6 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp15) {
        closure_3 = tmp15;
        if (0 === c4) {
          c6 = 3;
          throw tmp15;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
({ AnalyticEvents: c9, Endpoints: c10 } = Constants);
({ MAX_FAVORITES: unpackModuleId, UserSettingsDelay: closure_12 } = UserSettingsConstants);
let result = size.fileFinishedImporting("actions/EmojiActionCreators.tsx");

export function setDiversityColor(c4) {
  let value;
  _require = c4;
  let str = arg1;
  if (arg1 === undefined) {
    str = "other";
  }
  const diversitySurrogate = EmojiStore.diversitySurrogate;
  if (diversitySurrogate !== c4) {
    let str3 = "default";
    let str2 = "default";
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const EMOJI_SKIN_TONE_CHANGED = constants.EMOJI_SKIN_TONE_CHANGED;
    AppAnalyticsUtilsDefault;
    if ("" !== diversitySurrogate) {
      const convert = module_5189.convert;
      str2 = convert.toCodePoint(diversitySurrogate);
    }
    obj = { from_skin_tone: str2, to_skin_tone: str3, source: str };
    if ("" !== c4) {
      const convert2 = module_5189.convert;
      str3 = convert2.toCodePoint(c4);
    }
    trackWithMetadata(EMOJI_SKIN_TONE_CHANGED, obj);
  }
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  PreloadedUserSettingsActionCreators.updateAsync("textAndImages", async (diversitySurrogate) => {
    const StringValue = wrappers.StringValue;
    diversitySurrogate.diversitySurrogate = StringValue.create();
    diversitySurrogate.diversitySurrogate.value = value;
  }, constants2.FREQUENT_USER_ACTION);
}
export function fetchEmoji(guildId) {
  _require = guildId;
  obj = DispatcherDefault;
  let obj2 = { type: "EMOJI_FETCH", guildId };
  obj.dispatch(obj2);
  const HTTP = require("HTTPUtils").HTTP;
  const obj3 = { url: closure_10.GUILD_EMOJIS(guildId), oldFormErrors: true, rejectWithError: true };
  const value = HTTP.get(obj3);
  value.then((body) => {
    obj = DispatcherDefault;
    const obj2 = { type: "EMOJI_FETCH_SUCCESS", guildId, emojis: body.body };
    return obj.dispatch(obj2);
  }, () => {
    obj = DispatcherDefault;
    const obj2 = { type: "EMOJI_FETCH_FAILURE", guildId };
    return obj.dispatch(obj2);
  });
}
export function uploadEmoji(guildId) {
  let image;
  let name;
  let obj3;
  let originalMd5;
  let page;
  let roles;
  let tmp3Result;
  guildId = guildId.guildId;
  const analyticsLocation = guildId.analyticsLocation;
  ({ image, name, roles, originalMd5 } = guildId);
  obj = DispatcherDefault;
  obj.dispatch({ type: "EMOJI_UPLOAD_START", guildId });
  const HTTP = guildId(1287).HTTP;
  const request = { url: closure_10.GUILD_EMOJIS(guildId), body: { image, name, roles }, headers: obj3.buildHeadersForMd5(originalMd5), context: { client_event_source: page }, oldFormErrors: true, rejectWithError: tmp3Result.rejectWithMigratedError() };
  const post = HTTP.post;
  page = undefined;
  obj3 = InlineUploaderDefault;
  const tmp3 = guildId;
  if (analyticsLocation != null) {
    page = analyticsLocation.page;
  }
  tmp3Result = tmp3(1287);
  const postResult = post(request);
  return postResult.then((body) => {
    obj = DispatcherDefault;
    const obj2 = { type: "EMOJI_UPLOAD_STOP", guildId };
    obj.dispatch(obj2);
    return body.body;
  }, (arg0) => {
    obj = DispatcherDefault;
    const obj2 = { type: "EMOJI_UPLOAD_STOP", guildId };
    obj.dispatch(obj2);
    return Promise.reject(arg0);
  });
}
export function deleteEmoji(guildId, id, replaced_by) {
  let tmp3Result;
  let tmp4;
  obj = DispatcherDefault;
  const obj2 = { type: "EMOJI_DELETE", guildId, emojiId: id };
  obj.dispatch(obj2);
  const HTTP = HTTPUtils.HTTP;
  const request = { url: authStore.GUILD_EMOJI(guildId, id), body: tmp4, oldFormErrors: true, rejectWithError: tmp3Result.rejectWithMigratedError() };
  const del = HTTP.del;
  tmp4 = undefined;
  if (null != replaced_by) {
    tmp4 = { replaced_by };
    const obj3 = { replaced_by };
  }
  tmp3Result = HTTPUtils;
  const delResult = del(request);
  return delResult.then(() => {
    const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
    const announce = AccessibilityAnnouncer.announce;
    const intl = require("intl").intl;
    announce(intl.string(require("intl").t.L3UUha));
  });
}
export function updateEmoji() {
  return obj(...arguments);
}
export function getFavoriteEmojiNameOrId(id) {
  let tmp = null;
  if (null != id) {
    let name = id.id;
    if (name == null) {
      obj = UnicodeEmojisDefault;
      const result = obj.convertSurrogateToBase(id.surrogates);
      let name1;
      if (result != null) {
        name1 = result.name;
      }
      name = name1;
    }
    if (name == null) {
      name = id.name;
    }
    tmp = name;
  }
  return tmp;
}
export function favoriteEmoji(customEmojiFromJoinedGuild) {
  let name;
  let tmp = null;
  if (null != customEmojiFromJoinedGuild) {
    name = customEmojiFromJoinedGuild.id;
    if (name == null) {
      let tmp2 = importDefault;
      obj = UnicodeEmojisDefault;
      const result = obj.convertSurrogateToBase(customEmojiFromJoinedGuild.surrogates);
      let name1;
      if (result != null) {
        name1 = result.name;
      }
      name = name1;
    }
    if (name == null) {
      name = customEmojiFromJoinedGuild.name;
    }
    tmp = name;
  }
  name = tmp;
  if (null != tmp) {
    const FrecencyUserSettingsActionCreators = name(5071).FrecencyUserSettingsActionCreators;
    FrecencyUserSettingsActionCreators.updateAsync("favoriteEmojis", async (emojis) => {
      let flag;
      let intl;
      let intl2;
      let obj4;
      const emojis1 = emojis.emojis;
      let tmp2 = emojis1;
      if (GuildAvailabilityStore.totalUnavailableGuilds <= 0) {
        tmp2 = emojis1;
        if (GatewayConnectionStore.isConnected()) {
          const mapped = emojis1.map(f100614);
          const found = mapped.filter(GlobalUtils.isNotNullish);
          const items = [];
          obj = dedupeEmojisByNameOrIdDefault(found);
          HermesBuiltin.arraySpread(items, obj.keys(), 0);
          tmp2 = items;
        }
      }
      emojis.emojis = tmp2;
      const obj2 = _modDef12;
      if (obj2.size(emojis.emojis) >= unpackModuleId) {
        const obj3 = { title: intl.string(intl3.t["+XYXtZ"]), body: intl2.formatToPlainString(intl3.t.JaIyFi, obj4) };
        const show = tmp10(5669).show;
        AlertActionCreatorsDefault;
        intl = intl3.intl;
        intl2 = intl3.intl;
        obj4 = { count: tmp12 };
        show(obj3);
        flag = false;
      } else {
        emojis = emojis.emojis;
        const hasItem = emojis.includes(name);
        flag = !hasItem;
        const tmp13 = name;
        if (flag) {
          const emojis2 = emojis.emojis;
          emojis2.push(tmp13);
        }
      }
      return flag;
    }, constants2.INFREQUENT_USER_ACTION);
  }
}
export function reorderFavoriteEmoji(id, id2) {
  let name;
  let name2;
  let tmp = null;
  if (null != id) {
    name = id.id;
    if (name == null) {
      let tmp2 = name2;
      obj = name2(5188);
      const result = obj.convertSurrogateToBase(id.surrogates);
      let name1;
      if (result != null) {
        name1 = result.name;
      }
      name = name1;
    }
    if (name == null) {
      name = id.name;
    }
    tmp = name;
  }
  name = tmp;
  let tmp6 = null;
  if (null != id2) {
    name2 = id2.id;
    if (name2 == null) {
      const obj2 = name2(5188);
      const result1 = obj2.convertSurrogateToBase(id2.surrogates);
      let name3;
      if (result1 != null) {
        name3 = result1.name;
      }
      name2 = name3;
    }
    if (name2 == null) {
      name2 = id2.name;
    }
    tmp6 = name2;
  }
  name2 = tmp6;
  const tmp11 = null != tmp && null != tmp6 && tmp !== tmp6;
  if (tmp11) {
    const FrecencyUserSettingsActionCreators = name(5071).FrecencyUserSettingsActionCreators;
    FrecencyUserSettingsActionCreators.updateAsync("favoriteEmojis", async (emojis) => {
      emojis = emojis.emojis;
      let tmp2 = emojis;
      if (GuildAvailabilityStore.totalUnavailableGuilds <= 0) {
        tmp2 = emojis;
        if (GatewayConnectionStore.isConnected()) {
          const mapped = emojis.map(f100614);
          const found = mapped.filter(GlobalUtils.isNotNullish);
          const items = [];
          obj = dedupeEmojisByNameOrIdDefault(found);
          HermesBuiltin.arraySpread(items, obj.keys(), 0);
          tmp2 = items;
        }
      }
      emojis.emojis = tmp2;
      const emojis1 = emojis.emojis;
      const index = emojis1.indexOf(name);
      const emojis2 = emojis.emojis;
      const index1 = emojis2.indexOf(name2);
      const tmp10 = name;
      if (-1 !== index) {
        if (-1 !== index1) {
          if (index !== index1) {
            const emojis3 = emojis.emojis;
            emojis3.splice(index, 1);
            const emojis4 = emojis.emojis;
            emojis4.splice(index1, 0, tmp10);
          }
        }
      }
      return false;
    }, constants2.INFREQUENT_USER_ACTION);
  }
}
export function unfavoriteEmoji(customEmojiFromJoinedGuild) {
  let name;
  let tmp = null;
  if (null != customEmojiFromJoinedGuild) {
    name = customEmojiFromJoinedGuild.id;
    if (name == null) {
      let tmp2 = importDefault;
      obj = UnicodeEmojisDefault;
      const result = obj.convertSurrogateToBase(customEmojiFromJoinedGuild.surrogates);
      let name1;
      if (result != null) {
        name1 = result.name;
      }
      name = name1;
    }
    if (name == null) {
      name = customEmojiFromJoinedGuild.name;
    }
    tmp = name;
  }
  name = tmp;
  if (null != tmp) {
    const FrecencyUserSettingsActionCreators = name(5071).FrecencyUserSettingsActionCreators;
    FrecencyUserSettingsActionCreators.updateAsync("favoriteEmojis", async (emojis) => {
      let emoji;
      const emojis1 = emojis.emojis;
      let tmp2 = emojis1;
      if (GuildAvailabilityStore.totalUnavailableGuilds <= 0) {
        tmp2 = emojis1;
        if (GatewayConnectionStore.isConnected()) {
          const mapped = emojis1.map(f100614);
          const found = mapped.filter(GlobalUtils.isNotNullish);
          obj = dedupeEmojisByNameOrIdDefault(found);
          const items = [];
          HermesBuiltin.arraySpread(items, obj.keys(), 0);
          tmp2 = items;
        }
      }
      emojis.emojis = tmp2;
      emojis = emojis.emojis;
      if (emojis.includes(name)) {
        const emojis2 = emojis.emojis;
        emojis.emojis = emojis2.filter((item) => name !== item);
      } else {
        return false;
      }
    }, constants2.INFREQUENT_USER_ACTION);
  }
}
