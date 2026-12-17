// Module ID: 8735
// Function ID: 8736
// Name: MessageParser
// Dependencies: [6203, 6249, 5167, 5246, 5228, 5222, 5179, 5247, 5257, 5371, 1391, 1071, 6816, 1394, 5943, 2076, 6814, 8736, 8737, 5143, 5261, 8738, 6821, 5370, 5942, 12, 6827, 1114, 8739, 6189, 1258, 5265, 2]
// Exports: createParserStateCache, parseAndRebuild, parseMessageContentSegments

// Module 8735 (MessageParser)
import intl2 from "intl" /* 1114 */;
import EmojiConstants from "EmojiConstants" /* 1394 */;
import UserSettings from "UserSettings" /* 5143 */;
import GuildChannelStore2 from "GuildChannelStore" /* 5246 */;
import UnicodeEmojisDefault from "UnicodeEmojis" /* 5261 */;
import UserUtilsDefault from "UserUtils" /* 5370 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5942 */;
import useChannelName from "useChannelName" /* 5943 */;
import MarkupRulesDefault from "MarkupRules" /* 6814 */;
import ChannelAutocompleteConstants from "ChannelAutocompleteConstants" /* 6816 */;
import MarkupTextRule2 from "MarkupTextRule" /* 6821 */;
import getSoundmojiASTFromString from "getSoundmojiASTFromString" /* 6827 */;
import AutocompleteBoundaryUtils from "AutocompleteBoundaryUtils" /* 8736 */;
import parseContentForSuppressNotifications from "parseContentForSuppressNotifications" /* 8737 */;
import getGuildOrPackEmojiByNameDefault from "getGuildOrPackEmojiByName" /* 8738 */;
import EmojiStore_mod from "EmojiStore" /* 6203 */;
import ActiveJoinedThreadsStore from "ActiveJoinedThreadsStore" /* 6249 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import GuildMemberStore from "GuildMemberStore" /* 5228 */;
import GuildRoleStore from "GuildRoleStore" /* 5222 */;
import GuildStore from "GuildStore" /* 5179 */;
import PermissionStore from "PermissionStore" /* 5247 */;
import RelationshipStore from "RelationshipStore" /* 5257 */;
import StreamerModeStore from "StreamerModeStore" /* 5371 */;
import UserStore from "UserStore" /* 1391 */;
import Constants from "Constants" /* 1071 */;
import module_2076_mod from "module_2076" /* 2076 */;
import "module_2076";
import module_12 from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

const MarkupTextRuleDefault = MarkupTextRule2;
const GuildChannelStore = GuildChannelStore2;
let c1, closure_3, dependencyMap, importDefault, map;

let MARKDOWN_SPOILER_REGEXP;
let MARKDOWN_STATIC_ROUTE_NAME_REGEXP;
let closure_15;
let module_2076;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
let obj17;
let obj18;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj9;
let str;
let str2;
let str3;
let str4;
let str5;
let str6;
let str7;
function parse(content) {
  return { type: str7.type, content: content[0] };
}
const parse2 = function parse(content) {
  return { type: "text", content: content[0] };
};
function matchPrefix(arg0, str, arr, arg3) {
  let tmp;
  function getPrefixLookup(arr) {
    let obj = weakMap;
    let value = weakMap.get(arr);
    if (null != value) {
      return value;
    } else {
      const obj2 = { children: map, entries: [] };
      let _Map = Map;
      let self = this;
      let self2 = this;
      map = new Map();
      let tmp4 = map;
      const item = arr.forEach(function(text) {
        let tmp = obj2;
        const str = text.text;
        const formatted = str.toLowerCase();
        const iter = formatted[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let children = tmp.children;
          let tmp4 = nextResult;
          let value = children.get(nextResult);
          let tmp7 = value;
          if (null == value) {
            let obj = { children: map, entries: [] };
            let _Map = Map;
            let self = this;
            let self2 = this;
            map = new Map();
            tmp7 = obj;
            let children2 = tmp.children;
            let result = children2.set(tmp4, obj);
          }
          tmp = tmp7;
          continue;
        }
        const entries = tmp.entries;
        entries.push(text);
      });
      let result = obj.set(arr, obj2);
      return obj2;
    }
  }
  if (str[0] === arg0) {
    str = str.substring(arg0.length);
    let tmp3 = getPrefixLookup(arr);
    let formatted = str.toLowerCase();
    let tmp5 = formatted;
    let obj = formatted[Symbol.iterator]();
    let tmp7 = formatted;
    let tmp9 = obj;
    while (obj !== undefined) {
      let tmp10 = tmp3;
      let children = tmp3.children;
      let value = children.get(tmp8);
      tmp3 = value;
      if (null == value) {
        obj.return();
        break;
      } else {
        let entries = tmp3.entries;
        for (const item10027 of entries) {
          let tmp13 = item10027;
          let tmp15 = null == tmp;
          if (!tmp15) {
            let tmp17 = tmp13.text === str;
            if (tmp17) {
              tmp17 = tmp.text !== str;
            }
            tmp15 = tmp17;
          }
          if (!tmp15) {
            let tmp20 = tmp.text !== str;
            if (tmp20) {
              tmp20 = tmp13.text.length > tmp.text.length;
            }
            tmp15 = tmp20;
          }
          if (tmp15) {
            tmp = item10027;
          }
          continue;
        }
        continue;
      }
      let tmp25;
      if (null != tmp) {
        let items = [arg0 + tmp.text, tmp.id, arg3];
        tmp25 = items;
      }
      return tmp25;
    }
  }
}
function rebuild(arr, arg1, arg2, arg3) {
  let c3;
  let closure_0 = arg1;
  let closure_1 = arg2;
  let closure_2 = arg3;
  content = "";
  const items = [];
  const item = arr.forEach((content) => {
    let regex;
    function handleEmoji(emojiContext, type, f130522) {
      if (null != f130522) {
        if ("customEmoticon" === type.type) {
          f130522(type.emoji, false);
        }
        if ("emoticon" === type.type) {
          const obj = closure_1_1(closure_1_2[20]);
          const result = obj.translateSurrogatesToInlineEmoji(type.content);
          let match = regex.exec(result);
          if (null !== match) {
            while (true) {
              if (null != match[1]) {
                if ("" !== match[1]) {
                  let byId;
                  if (emojiContext.emojiContext) {
                    emojiContext = emojiContext.emojiContext;
                    byId = emojiContext.getById(match[1]);
                  }
                  if (byId) {
                    let tmp11 = type.isShortcut || false;
                    let tmp12 = f130522(byId, tmp11);
                  }
                  match = regex.exec(result);
                  if (null === match) {
                    break;
                  }
                }
              }
              let obj2 = closure_1_1(closure_1_2[20]);
              byId = obj2.getByName(match[2]);
            }
          }
        }
      }
    }
    handleEmoji(isNotification, content, f130522);
    const tmp2 = f130522;
    if (typeof content.content === "string") {
      const type = content.type;
      if ("emoji" === type) {
        const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
        closure_4.push(obj3);
        closure_3 = closure_3 + content.content;
      } else {
        if ("codeBlock" !== type) {
          if ("inlineCode" !== type) {
            if ("mention" !== type) {
              if ("roleMention" !== type) {
                if ("gameMention" !== type) {
                  if ("channel" !== type) {
                    let tmp9 = closure_3;
                    closure_3 = closure_3 + closure_1(content.content);
                  }
                }
              }
            }
          }
        }
        if (true === isNotification.isNotification) {
          let tmp12 = closure_3;
          let tmp13 = parserState;
          let obj2 = parserState(closure_2_2[28]);
          closure_3 = closure_3 + obj2.isolate(content.content);
        } else {
          let tmp11 = closure_3;
          closure_3 = closure_3 + content.content;
        }
      }
    } else {
      const _Array = Array;
      if (content.content.constructor === Array) {
        const tmp24 = closure_2_26(content.content, isNotification, closure_1, tmp2);
        const emoji = tmp24.emoji;
        content = tmp24.content;
        for (const item10008 of emoji) {
          let obj = { position: closure_3.length + item10008.position, length: null, id: null };
          ({ length: obj.length, id: obj.id } = item10008);
          let arr2 = closure_4.push(obj);
          continue;
        }
        let tmp8 = closure_3;
        closure_3 = closure_3 + content;
      }
    }
  });
  return { content, emoji: items };
}
function createParserState(getGuildId, mentionGames) {
  let arr2;
  let closure_1;
  let combined;
  let customEmoticonRegex;
  let items;
  let mapped1;
  let mapped4;
  let sortedRoles;
  let tmp9Result2Result;
  let guildId;
  if (getGuildId != null) {
    guildId = getGuildId.getGuildId();
  }
  let guild = null;
  if (null != guildId) {
    let tmp3 = GuildStore;
    guild = GuildStore.getGuild(guildId);
  }
  importDefault = PermissionStore.can(constants.MENTION_EVERYONE, getGuildId);
  let isPrivateResult;
  if (getGuildId != null) {
    isPrivateResult = getGuildId.isPrivate();
  }
  if (isPrivateResult) {
    const recipients = getGuildId.recipients;
    const mapped = recipients.map((userId) => ({ userId, nick: null }));
    const currentUser = UserStore.getCurrentUser();
    mapped1 = mapped;
    if (null != currentUser) {
      let obj = { userId: currentUser.id, nick: null };
      let arr = mapped.push(obj);
      mapped1 = mapped;
    }
  } else if (null != guildId) {
    const members = GuildMemberStore.getMembers(guildId);
    mapped1 = members.map((userId) => ({ userId: userId.userId, nick: userId.nick }));
  } else {
    mapped1 = [];
  }
  const tmp11 = require("module_12");
  const tmp11Result = tmp11(mapped1.reduce((arr, userId) => {
    userId = userId.userId;
    user = user.getUser(userId);
    if (null != user) {
      const obj = { id: userId, text: user.tag };
      arr.push(obj);
    }
    return arr;
  }, []));
  const tmp13 = require("module_12");
  if (null != guild) {
    sortedRoles = GuildRoleStore.getSortedRoles(guild.id);
  } else {
    sortedRoles = [];
  }
  const tmp13Result = tmp13(sortedRoles);
  const found = tmp13Result.filter((mentionable) => closure_1 || mentionable.mentionable);
  const mapped2 = found.map((id) => ({ id: id.id, text: id.name }));
  const tmp9Result = require("module_12");
  const tmp9ResultResult = tmp9Result(GuildChannelStore.getTextChannelNameDisambiguations(guildId));
  const mapped3 = tmp9ResultResult.map((id) => ({ id: id.id, text: id.name }));
  if (null != guildId) {
    const tmp9Result3 = require("module_12");
    const tmp9Result1Result = tmp9Result3(guildId(6189).COMMAND_SUPPORTED_CHANNEL_TYPE_KEYS);
    const found1 = tmp9Result1Result.filter((item) => item !== closure_1_7);
    const flatMapResult = found1.flatMap((item) => {
      const arr = GuildChannelStore.getChannels(guildId)[item];
      return arr.map((channel) => {
        let obj2;
        let tmp3;
        channel = channel.channel;
        if (!channel.isCategory()) {
          const obj = { id: channel.channel.id, text: obj2.computeChannelName(channel.channel, user, closure_1_12) };
          tmp3 = obj;
          obj2 = guildId(closure_1_2[14]);
        } else {
          tmp3 = null;
        }
        return tmp3;
      });
    });
    const iter = flatMapResult.filter(guildId(1258).isNotNullish);
    items = iter.value();
  } else {
    items = [];
  }
  if (null != guildId) {
    const allActiveJoinedThreads = ActiveJoinedThreadsStore.computeAllActiveJoinedThreads(guildId);
    mapped4 = allActiveJoinedThreads.map((id) => {
      let obj2;
      const obj = { id: id.id, text: obj2.computeChannelName(id, user, RelationshipStore) };
      obj2 = guildId(dependencyMap[14]);
      return obj;
    });
  } else {
    mapped4 = [];
  }
  const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(guildId);
  const escapedCustomEmoticonNames = disambiguatedEmojiContext.getEscapedCustomEmoticonNames();
  const customEmoji = disambiguatedEmojiContext.getCustomEmoji();
  let obj2 = { inline: true, mentionableRoles: mapped2, guild, users: tmp11Result, games: tmp9Result2Result.map((id) => ({ id: id.id, text: id.name })), channels: combined.concat(mapped4), emojiContext: disambiguatedEmojiContext, customEmoticonsRegex: customEmoticonRegex, customEmoji, textExclusions: escapedCustomEmoticonNames, isNotification: false };
  customEmoticonRegex = disambiguatedEmojiContext.getCustomEmoticonRegex();
  const tmp9Result4 = require("module_12");
  if (null != mentionGames) {
    const _Array = Array;
    arr2 = Array.from(mentionGames.values());
  } else {
    arr2 = [];
  }
  tmp9Result2Result = tmp9Result4(arr2);
  combined = mapped3.concat(items);
  return obj2;
}
function NOOP(arg0) {
  return arg0;
}
function unparseWithMeta(content1, id, isNotification) {
  let c2;
  let c3;
  let omitResult;
  let translateSurrogatesToInlineEmoji;
  const channel = ChannelStore.getChannel(id);
  let guildId = null;
  if (null != channel) {
    guildId = channel.getGuildId();
  }
  let guild = null;
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  const tmp4 = isNotification;
  if (tmp4) {
    omitResult = obj8;
  } else {
    const obj2 = translateSurrogatesToInlineEmoji(12);
    omitResult = obj2.omit(obj8, ["spoiler", "timestamp", "unicodeEmoji"]);
  }
  if (isNotification) {
    translateSurrogatesToInlineEmoji = NOOP;
  } else {
    translateSurrogatesToInlineEmoji = translateSurrogatesToInlineEmoji(5261).translateSurrogatesToInlineEmoji;
  }
  const obj = { inline: true, guild, channelId: id, isNotification };
  const obj4 = translateSurrogatesToInlineEmoji(2076);
  dependencyMap = undefined;
  content = "";
  const items = [];
  const arr = obj4.parserFor(omitResult)(content1, obj);
  const item = arr.forEach((content) => {
    let regex;
    function handleEmoji(emojiContext, type, f130522) {
      if (null != f130522) {
        if ("customEmoticon" === type.type) {
          f130522(type.emoji, false);
        }
        if ("emoticon" === type.type) {
          const obj = closure_1_1(closure_1_2[20]);
          const result = obj.translateSurrogatesToInlineEmoji(type.content);
          let match = regex.exec(result);
          if (null !== match) {
            while (true) {
              if (null != match[1]) {
                if ("" !== match[1]) {
                  let byId;
                  if (emojiContext.emojiContext) {
                    emojiContext = emojiContext.emojiContext;
                    byId = emojiContext.getById(match[1]);
                  }
                  if (byId) {
                    let tmp11 = type.isShortcut || false;
                    let tmp12 = f130522(byId, tmp11);
                  }
                  match = regex.exec(result);
                  if (null === match) {
                    break;
                  }
                }
              }
              let obj2 = closure_1_1(closure_1_2[20]);
              byId = obj2.getByName(match[2]);
            }
          }
        }
      }
    }
    handleEmoji(isNotification, content, f130522);
    const tmp2 = f130522;
    if (typeof content.content === "string") {
      const type = content.type;
      if ("emoji" === type) {
        const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
        closure_4.push(obj3);
        closure_3 = closure_3 + content.content;
      } else {
        if ("codeBlock" !== type) {
          if ("inlineCode" !== type) {
            if ("mention" !== type) {
              if ("roleMention" !== type) {
                if ("gameMention" !== type) {
                  if ("channel" !== type) {
                    let tmp9 = closure_3;
                    closure_3 = closure_3 + closure_1(content.content);
                  }
                }
              }
            }
          }
        }
        if (true === isNotification.isNotification) {
          let tmp12 = closure_3;
          let tmp13 = parserState;
          let obj2 = parserState(closure_2_2[28]);
          closure_3 = closure_3 + obj2.isolate(content.content);
        } else {
          let tmp11 = closure_3;
          closure_3 = closure_3 + content.content;
        }
      }
    } else {
      const _Array = Array;
      if (content.content.constructor === Array) {
        const tmp24 = closure_2_26(content.content, isNotification, closure_1, tmp2);
        const emoji = tmp24.emoji;
        content = tmp24.content;
        for (const item10008 of emoji) {
          let obj = { position: closure_3.length + item10008.position, length: null, id: null };
          ({ length: obj.length, id: obj.id } = item10008);
          let arr2 = closure_4.push(obj);
          continue;
        }
        let tmp8 = closure_3;
        closure_3 = closure_3 + content;
      }
    }
  });
  return { content, emoji: items };
}
let EmojiStore = EmojiStore_mod;
let closure_7 = GuildChannelStore2.GUILD_SELECTABLE_CHANNELS_KEY;
({ Permissions: closure_15, MARKDOWN_SPOILER_REGEXP, MARKDOWN_STATIC_ROUTE_NAME_REGEXP } = Constants);
const GAME_MENTION_SENTINEL = ChannelAutocompleteConstants.GAME_MENTION_SENTINEL;
const EmojiIntention = EmojiConstants.EmojiIntention;
const weakMap = new WeakMap();
const weakMap1 = new WeakMap();
let tmp5 = /^<@!?(\d+)>/;
let tmp6 = /^<@&(\d+)>/;
let tmp7 = /^<#(\d+)>/;
let tmp8 = /^<a?:(\w+):(\d+)>/;
const re21 = /(@everyone|@here|@Clyde)\b/;
let obj = {
  link: { order: str.order, match: str.match, parse },
  autolink: { order: str2.order, match: str2.match, parse },
  url: { order: str3.order, match: str3.match, parse },
  inlineCode: { order: str4.order, match: str4.match, parse },
  codeBlock: { order: str5.order, match: str5.match, parse },
  rawUserMention: obj2,
  rawRoleMention: obj3,
  rawChannelMention: obj4,
  rawEmoji: obj5,
  mention: {
    match(arg0, games, str) {
      if ("@" !== arg0[0]) {
        if (arg0[0] !== GAME_MENTION_SENTINEL) {
          return null;
        }
      }
      const parts = str.split(" ");
      const sum = parts.pop() + arg0;
      if (null == str[str.length - 1]) {
        const searchResult = sum.search(/\s/);
        let substr = sum;
        if (-1 !== searchResult) {
          substr = sum.slice(0, searchResult);
        }
        const index = substr.indexOf("@", 1);
        let flag = false;
        if (-1 !== index) {
          let obj = /\.[^.]/g;
          obj.lastIndex = index + 2;
          flag = obj.test(substr);
        }
        if (flag) {
          return null;
        }
      } else {
        const AUTOCOMPLETE_BOUNDARY_CHARACTERS_SET = AutocompleteBoundaryUtils.AUTOCOMPLETE_BOUNDARY_CHARACTERS_SET;
      }
      const tmp9 = matchPrefix(GAME_MENTION_SENTINEL, arg0, games.games, "gameMention");
      if (null != tmp9) {
        return tmp9;
      } else if ("@" !== arg0[0]) {
        return null;
      } else {
        const tmp8Result = matchPrefix("@", arg0, games.users, "mention");
        if (null != tmp8Result) {
          return tmp8Result;
        } else {
          const tmp8Result3 = matchPrefix("@", arg0, games.mentionableRoles, "roleMention");
          if (null != tmp8Result3) {
            return tmp8Result3;
          } else {
            let value = weakMap1.get(games.users);
            const obj2 = weakMap1;
            if (null == value) {
              const users = games.users;
              const mapped = users.map((text) => {
                const obj = { text: str.split("#")[0] };
                const merged = Object.assign(text);
                return obj;
              });
              const result = obj2.set(games.users, mapped);
              value = mapped;
            }
            str = "@";
            const tmp8Result4 = matchPrefix("@", arg0, value, "mention");
            if (null == tmp8Result4) {
              return null;
            } else {
              const match = re21.exec(arg0);
              if (null != match) {
                if (tmp8Result4[0].length <= match[0].length) {
                  return null;
                }
              }
              if ("" === str) {
                const SILENT_RE = parseContentForSuppressNotifications.SILENT_RE;
                const match1 = SILENT_RE.exec(arg0);
                if (null != match1) {
                  if (tmp8Result4[0].length <= match1[0].length) {
                    return null;
                  }
                }
              }
              return tmp8Result4;
            }
          }
        }
      }
    },
    parse(arg0) {
      let tmp;
      let tmp2;
      [, tmp, tmp2] = arg0;
      if ("gameMention" === tmp2) {
        const _HermesInternal2 = HermesInternal;
        const obj2 = { type: tmp2, content: "<@$" + tmp + ">" };
        return obj2;
      } else {
        let str = "@";
        if ("roleMention" === tmp2) {
          str = "@&";
        }
        const _HermesInternal = HermesInternal;
        const obj = { type: tmp2, content: "<" + str + tmp + ">" };
        return obj;
      }
    }
  },
  channel: {
    match(str, channels) {
      channels = channels.channels;
      let closure_0;
      let tmp;
      if (str[0] === "#") {
        if ("\"" !== str[1]) {
          tmp = matchPrefix("#", str, channels, "channel");
        } else {
          let num2 = 2;
          let num = 2;
          if (2 < str.length) {
            while (true) {
              let sum;
              if ("\\" !== str[num2]) {
                sum = num2;
                num = num2;
                if ("\"" === str[num2]) {
                  break;
                }
              } else {
                sum = num2 + 1;
              }
              num2 = sum + 1;
              num = num2;
              if (num2 >= str.length) {
                break;
              }
            }
          }
          const substr = str.substring(0, num + 1);
          const obj = useChannelName;
          closure_0 = obj.unescapeChannelName(str.substring(2, num));
          const found = channels.find((text) => closure_0 === text.text);
          let tmp9;
          if (null != found) {
            const items = [substr, found.id, "channel"];
            tmp9 = items;
          }
          tmp = tmp9;
        }
      }
      if (tmp == null) {
        tmp = null;
      }
      return tmp;
    },
    parse(arg0) {
      const obj = { type: "text", content: "<#" + arg0[1] + ">" };
      return obj;
    }
  },
  emoticon: {
    match(arg0, arg1, arg2) {
      const ConvertEmoticons = UserSettings.ConvertEmoticons;
      if (ConvertEmoticons.getSetting()) {
        if (0 !== arg2.length) {
          const obj = /\s$/;
          if (!obj.test(arg2)) {
            return null;
          }
        }
        const EMOJI_SHORTCUT_RE = UnicodeEmojisDefault.EMOJI_SHORTCUT_RE;
        const match = EMOJI_SHORTCUT_RE.exec(arg0);
        let tmp9 = null;
        if (null != match) {
          if (match[0].length !== arg0.length) {
            if (" " !== arg0[match[0].length]) {
              tmp9 = null;
            }
          }
          tmp9 = match;
        }
        return tmp9;
      } else {
        return null;
      }
    },
    parse(arg0) {
      let obj2;
      const obj = { type: "emoticon", content: obj2.convertShortcutToName(arg0[1]), isShortcut: true };
      obj2 = UnicodeEmojisDefault;
      return obj;
    }
  },
  emoji: obj6,
  customEmoticons: {
    match(arg0, customEmoticonsRegex) {
      customEmoticonsRegex = customEmoticonsRegex.customEmoticonsRegex;
      let match;
      if (customEmoticonsRegex != null) {
        match = customEmoticonsRegex.exec(arg0);
      }
      if (match == null) {
        match = null;
      }
      return match;
    },
    parse(arg0, arg1, emojiContext) {
      let obj;
      let tmp;
      let tmp2;
      [tmp, tmp2] = arg0;
      emojiContext = emojiContext.emojiContext;
      const emoticonByName = emojiContext.getEmoticonByName(tmp2);
      if (null != emoticonByName) {
        let str = "";
        if (true === emoticonByName.animated) {
          str = "a";
        }
        const _HermesInternal = HermesInternal;
        obj = { type: "customEmoticon", content: "<" + str + ":" + emoticonByName.name + ":" + emoticonByName.id + ">", emoji: emoticonByName };
        const obj2 = { type: "customEmoticon", content: "<" + str + ":" + emoticonByName.name + ":" + emoticonByName.id + ">", emoji: emoticonByName };
      } else {
        obj = { type: "text", content: tmp };
      }
      return obj;
    }
  },
  text: obj7
};
str = module_2076.defaultRules.link;
str2 = module_2076.defaultRules.autolink;
str3 = module_2076.defaultRules.url;
str4 = MarkupRulesDefault.RULES.inlineCode;
str5 = MarkupRulesDefault.RULES.codeBlock;
obj2 = { match: module_2076.anyScopeRegex(tmp5), parse: parse2 };
module_2076 = module_2076_mod;
obj3 = { match: module_2076.anyScopeRegex(tmp6), parse: parse2 };
module_2076 = module_2076_mod;
obj4 = { match: module_2076.anyScopeRegex(tmp7), parse: parse2 };
module_2076 = module_2076_mod;
obj5 = { match: module_2076.anyScopeRegex(tmp8), parse: parse2 };
module_2076 = module_2076_mod;
obj6 = {
  order: MarkupRulesDefault.RULES.emoji.order,
  match(arg0) {
    const EMOJI_NAME_RE = UnicodeEmojisDefault.EMOJI_NAME_RE;
    return EMOJI_NAME_RE.exec(arg0);
  },
  parse(arg0, arg1, arg2) {
    let customEmoji;
    let emojiContext;
    let obj;
    let tmp;
    let tmp2;
    [tmp, tmp2] = arg0;
    ({ customEmoji, emojiContext } = arg2);
    const tmp3 = getGuildOrPackEmojiByNameDefault(emojiContext, tmp2, customEmoji);
    if (null != tmp3) {
      let str = "";
      if (true === tmp3.animated) {
        str = "a";
      }
      let name = tmp3.originalName;
      if (name == null) {
        name = tmp3.name;
      }
      const _HermesInternal = HermesInternal;
      obj = { type: "customEmoticon", content: "<" + str + ":" + name + ":" + tmp3.id + ">", emoji: tmp3 };
      const obj2 = { type: "customEmoticon", content: "<" + str + ":" + name + ":" + tmp3.id + ">", emoji: tmp3 };
    } else {
      obj = { type: "text", content: tmp };
    }
    return obj;
  }
};
obj7 = {
  match(arg0, textExclusions) {
    let match;
    if (typeof textExclusions.textExclusions === "string") {
      if ("" !== textExclusions.textExclusions) {
        const obj = MarkupTextRule2;
        const result = obj.textMarkupPatternWithExclusions(textExclusions.textExclusions);
        match = result.exec(arg0);
      }
      return match;
    }
    match = null;
    if (null != MarkupTextRuleDefault.match) {
      const str = MarkupTextRuleDefault;
      match = str.match(arg0, textExclusions, "");
    }
  }
};
Object.assign(MarkupTextRuleDefault);
let obj8 = { inlineCode: { order: str6.order, match: str6.match, parse }, codeBlock: { order: str7.order, match: str7.match, parse }, mention: obj9, roleMention: obj10, channel: obj11, emoji: obj12, soundboard: obj13, unicodeEmoji: obj14, spoiler: obj15, staticRouteLink: obj16, timestamp: obj17, text: obj18 };
str6 = MarkupRulesDefault.RULES.inlineCode;
str7 = MarkupRulesDefault.RULES.codeBlock;
obj9 = {
  match: module_2076.anyScopeRegex(tmp5),
  parse(arg0, arg1, channelId) {
    let guild;
    let isNotification;
    ({ isNotification, guild } = channelId);
    let closure_0;
    channelId = channelId.channelId;
    const user = UserStore.getUser(arg0[1]);
    if (null == user) {
      return { content: arg0[0] };
    } else {
      let str = "always";
      const getUserTag = UserUtilsDefault.getUserTag;
      UserUtilsDefault;
      if (isNotification) {
        str = "always";
        if (StreamerModeStore.enabled) {
          str = "never";
        }
      }
      const obj = { identifiable: str };
      const str2 = getUserTag(user, obj);
      if (isNotification) {
        let combined;
        let id;
        const getNickname = NicknameUtilsDefault.getNickname;
        NicknameUtilsDefault;
        if (guild != null) {
          id = guild.id;
        }
        let nickname = getNickname(id, channelId, user);
        if (nickname == null) {
          const tmp14Result3 = UserUtilsDefault;
          nickname = tmp14Result3.getGlobalName(user);
        }
        if (null != nickname) {
          const _HermesInternal6 = HermesInternal;
          combined = "@" + nickname;
        } else {
          const _HermesInternal5 = HermesInternal;
          combined = "@" + str2;
        }
        return { content: combined };
      } else if (user.bot) {
        const _HermesInternal4 = HermesInternal;
        const obj4 = { content: "@" + str2 };
        return obj4;
      } else {
        let id1;
        if (guild != null) {
          id1 = guild.id;
        }
        let str4 = "";
        if (null != id1) {
          closure_0 = str2.toLowerCase();
          let str5 = "";
          const tmp14Result4 = require("module_12");
          if (tmp14Result4.some(GuildRoleStore.getUnsafeMutableRoles(guild.id), (name) => {
            const str = name.name;
            return closure_0.startsWith(str.toLowerCase());
          })) {
            const _HermesInternal = HermesInternal;
            const combined1 = "" + user.discriminator;
            const _HermesInternal2 = HermesInternal;
            str5 = "#" + combined1.padStart(4, "0");
          }
          str4 = str5;
        }
        const _HermesInternal3 = HermesInternal;
        const obj5 = { content: "@" + str2 + str4 };
        return obj5;
      }
    }
  }
};
module_2076 = module_2076_mod;
obj10 = {
  match: module_2076.anyScopeRegex(tmp6),
  parse(content, arg1, guild) {
    guild = guild.guild;
    if (null != guild) {
      const role = GuildRoleStore.getRole(guild.id, content[1]);
      if (null != role) {
        const _HermesInternal = HermesInternal;
        const obj2 = { content: "@" + role.name };
        return obj2;
      }
    }
    return { content: content[0] };
  }
};
module_2076 = module_2076_mod;
obj11 = {
  match: module_2076.anyScopeRegex(tmp7),
  parse(arg0) {
    const channel = ChannelStore.getChannel(arg0[1]);
    if (null == channel) {
      content = arg0[0];
    } else {
      const obj = useChannelName;
      content = obj.computeChannelName(channel, UserStore, RelationshipStore, true, true);
    }
    return { content };
  }
};
module_2076 = module_2076_mod;
obj12 = {
  match: module_2076.anyScopeRegex(tmp8),
  parse(arg0, arg1, guild) {
    let name;
    let tmp;
    [, name, tmp] = arg0;
    guild = guild.guild;
    let id = null;
    const getDisambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext;
    if (guild) {
      id = guild.id;
    }
    const disambiguatedEmojiContext = getDisambiguatedEmojiContext(id);
    const byId = disambiguatedEmojiContext.getById(tmp);
    if (null != byId) {
      name = byId.name;
    }
    const obj = { content: ":" + name + ":", id: tmp };
    return obj;
  }
};
module_2076 = module_2076_mod;
obj13 = {
  match: module_2076.anyScopeRegex(getSoundmojiASTFromString.soundmojiRawFormatRegex),
  parse(arg0) {
    let tmp;
    let tmp2;
    [, tmp, tmp2] = arg0;
    const obj = { content: "<sound:" + tmp + ":" + tmp2 + ">" };
    return obj;
  }
};
module_2076 = module_2076_mod;
obj14 = {
  match: module_2076.anyScopeRegex(UnicodeEmojisDefault.EMOJI_NAME_RE),
  parse(arg0) {
    let tmp;
    let tmp2;
    [tmp, tmp2] = arg0;
    const obj = UnicodeEmojisDefault;
    const result = obj.convertNameToSurrogate(tmp2);
    if ("" !== result) {
      content = result;
    }
    return { content };
  }
};
module_2076 = module_2076_mod;
obj15 = {
  match: module_2076.anyScopeRegex(MARKDOWN_SPOILER_REGEXP),
  parse() {
    let str;
    const obj = { content: "<" + str.toLowerCase() + ">" };
    const intl = intl2.intl;
    str = intl.string(intl2.t["F+x38C"]);
    return obj;
  }
};
module_2076 = module_2076_mod;
obj16 = {
  match: module_2076.anyScopeRegex(MARKDOWN_STATIC_ROUTE_NAME_REGEXP),
  parse(arg0) {
    const obj = { content: "<id:" + arg0[1] + ">" };
    return obj;
  }
};
obj17 = {
  parse() {
    let obj;
    const items = [...arguments];
    const timestamp = MarkupRulesDefault.RULES.timestamp;
    const items1 = [...items];
    const applyResult = timestamp.parse.apply(items1);
    if ("text" === applyResult.type) {
      obj = { content: applyResult.content };
      const obj2 = { content: applyResult.content };
    } else {
      obj = { content: applyResult.formatted };
    }
    return obj;
  }
};
const merged1 = Object.assign(MarkupRulesDefault.RULES.timestamp);
obj18 = {};
const MarkupTextRule = Object.assign(MarkupTextRuleDefault);
let items = [obj, obj8];
let item = items.forEach((item) => {
  const keys = Object.keys(item);
  item = keys.forEach((item, order) => {
    item[item].order = order;
  });
});
module_2076 = module_2076_mod;
let closure_23 = module_2076.parserFor(obj);
module_2076 = module_2076_mod;
const parserFor = module_2076.parserFor;
let closure_24 = parserFor(module_12.mapValues(obj, (arg0, arg1) => {
  let fn;
  let closure_0 = arg0;
  let obj = {
    match: fn,
    parse(arg0, arg1, arg2) {
      const obj = { source: arg0[0] };
      const merged = Object.assign(closure_0.parse(arg0, arg1, arg2));
      return obj;
    }
  };
  let merged = Object.assign(arg0);
  if ("text" === arg1) {
    fn = (arr, matchText) => matchText.matchText(arr);
  } else {
    fn = arg0.match;
  }
  return obj;
}));
const re25 = /(?:<a?:\w+:(\d+)>)|:(?:([^\s:]+?)(?:::skin-tone-\d)?:)/g;
const obj19 = {
  parse(getGuildId, content, arg2, mentionGames) {
    let closure_0 = getGuildId;
    let tmp = arg2;
    let obj;
    if (tmp == null) {
      tmp = createParserState(getGuildId, mentionGames);
    }
    obj = { content, tts: false, invalidEmojis: [], validNonShortcutEmojis: [] };
    closure_0 = tmp;
    const arr = closure_23(obj.content, tmp);
    let closure_1 = obj(5261).translateInlineEmojiToSurrogates;
    const f96635 = (emoji, arg1) => {
      obj = obj(dependencyMap[31]);
      const obj2 = { emoji, channel, intention: constants.CHAT };
      if (obj.isEmojiPremiumLocked(obj2)) {
        const invalidEmojis = closure_1.invalidEmojis;
        invalidEmojis.push(emoji);
      } else {
        const tmp = arg1;
        if (!tmp) {
          const prop = closure_1.validNonShortcutEmojis;
          prop.push(emoji);
        }
      }
    };
    content = "";
    let closure_4 = [];
    const item = arr.forEach((content) => {
      let regex;
      function handleEmoji(emojiContext, type, f130522) {
        if (null != f130522) {
          if ("customEmoticon" === type.type) {
            f130522(type.emoji, false);
          }
          if ("emoticon" === type.type) {
            const obj = closure_1_1(closure_1_2[20]);
            const result = obj.translateSurrogatesToInlineEmoji(type.content);
            let match = regex.exec(result);
            if (null !== match) {
              while (true) {
                if (null != match[1]) {
                  if ("" !== match[1]) {
                    let byId;
                    if (emojiContext.emojiContext) {
                      emojiContext = emojiContext.emojiContext;
                      byId = emojiContext.getById(match[1]);
                    }
                    if (byId) {
                      let tmp11 = type.isShortcut || false;
                      let tmp12 = f130522(byId, tmp11);
                    }
                    match = regex.exec(result);
                    if (null === match) {
                      break;
                    }
                  }
                }
                let obj2 = closure_1_1(closure_1_2[20]);
                byId = obj2.getByName(match[2]);
              }
            }
          }
        }
      }
      handleEmoji(isNotification, content, f130522);
      const tmp2 = f130522;
      if (typeof content.content === "string") {
        const type = content.type;
        if ("emoji" === type) {
          const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
          closure_4.push(obj3);
          closure_3 = closure_3 + content.content;
        } else {
          if ("codeBlock" !== type) {
            if ("inlineCode" !== type) {
              if ("mention" !== type) {
                if ("roleMention" !== type) {
                  if ("gameMention" !== type) {
                    if ("channel" !== type) {
                      let tmp9 = closure_3;
                      closure_3 = closure_3 + closure_1(content.content);
                    }
                  }
                }
              }
            }
          }
          if (true === isNotification.isNotification) {
            let tmp12 = closure_3;
            let tmp13 = parserState;
            let obj2 = parserState(closure_2_2[28]);
            closure_3 = closure_3 + obj2.isolate(content.content);
          } else {
            let tmp11 = closure_3;
            closure_3 = closure_3 + content.content;
          }
        }
      } else {
        const _Array = Array;
        if (content.content.constructor === Array) {
          const tmp24 = closure_2_26(content.content, isNotification, closure_1, tmp2);
          const emoji = tmp24.emoji;
          content = tmp24.content;
          for (const item10008 of emoji) {
            let obj = { position: closure_3.length + item10008.position, length: null, id: null };
            ({ length: obj.length, id: obj.id } = item10008);
            let arr2 = closure_4.push(obj);
            continue;
          }
          let tmp8 = closure_3;
          closure_3 = closure_3 + content;
        }
      }
    });
    return obj;
  },
  parsePreprocessor(getGuildId, arg1) {
    return closure_23(arg1, createParserState(getGuildId));
  },
  unparse(content, id, isNotification) {
    return unparseWithMeta(content, id, isNotification).content;
  },
  unparseWithMeta
};
let result = size.fileFinishedImporting("modules/messages/MessageParser.tsx");

export default obj19;
export function parseAndRebuild(arg0, arg1, arg2) {
  let closure_1;
  let closure_2;
  let closure_0 = arg1;
  const arr = closure_23(arg0, arg1);
  importDefault = UnicodeEmojisDefault.translateInlineEmojiToSurrogates;
  dependencyMap = arg2;
  let c3 = "";
  let closure_4 = [];
  const item = arr.forEach((content) => {
    let regex;
    function handleEmoji(emojiContext, type, f130522) {
      if (null != f130522) {
        if ("customEmoticon" === type.type) {
          f130522(type.emoji, false);
        }
        if ("emoticon" === type.type) {
          const obj = closure_1_1(closure_1_2[20]);
          const result = obj.translateSurrogatesToInlineEmoji(type.content);
          let match = regex.exec(result);
          if (null !== match) {
            while (true) {
              if (null != match[1]) {
                if ("" !== match[1]) {
                  let byId;
                  if (emojiContext.emojiContext) {
                    emojiContext = emojiContext.emojiContext;
                    byId = emojiContext.getById(match[1]);
                  }
                  if (byId) {
                    let tmp11 = type.isShortcut || false;
                    let tmp12 = f130522(byId, tmp11);
                  }
                  match = regex.exec(result);
                  if (null === match) {
                    break;
                  }
                }
              }
              let obj2 = closure_1_1(closure_1_2[20]);
              byId = obj2.getByName(match[2]);
            }
          }
        }
      }
    }
    handleEmoji(isNotification, content, f130522);
    const tmp2 = f130522;
    if (typeof content.content === "string") {
      const type = content.type;
      if ("emoji" === type) {
        const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
        closure_4.push(obj3);
        closure_3 = closure_3 + content.content;
      } else {
        if ("codeBlock" !== type) {
          if ("inlineCode" !== type) {
            if ("mention" !== type) {
              if ("roleMention" !== type) {
                if ("gameMention" !== type) {
                  if ("channel" !== type) {
                    let tmp9 = closure_3;
                    closure_3 = closure_3 + closure_1(content.content);
                  }
                }
              }
            }
          }
        }
        if (true === isNotification.isNotification) {
          let tmp12 = closure_3;
          let tmp13 = parserState;
          let obj2 = parserState(closure_2_2[28]);
          closure_3 = closure_3 + obj2.isolate(content.content);
        } else {
          let tmp11 = closure_3;
          closure_3 = closure_3 + content.content;
        }
      }
    } else {
      const _Array = Array;
      if (content.content.constructor === Array) {
        const tmp24 = closure_2_26(content.content, isNotification, closure_1, tmp2);
        const emoji = tmp24.emoji;
        content = tmp24.content;
        for (const item10008 of emoji) {
          let obj = { position: closure_3.length + item10008.position, length: null, id: null };
          ({ length: obj.length, id: obj.id } = item10008);
          let arr2 = closure_4.push(obj);
          continue;
        }
        let tmp8 = closure_3;
        closure_3 = closure_3 + content;
      }
    }
  });
  return c3;
}
export function parseMessageContentSegments(result1, parserState) {
  let closure_0 = parserState;
  let items = [0];
  let num = 0;
  if (0 < result1.length) {
    do {
      let tmp3;
      let tmp = result1[num];
      let tmp2 = num;
      if ("\u000C" !== tmp) {
        if ("\t" === tmp) {
          let arr = items.push(num, num, num);
        }
        let tmp5 = "\r" === tmp && "\n" === result1[num + 1];
        let sum = num;
        if (tmp5) {
          sum = num + 1;
        }
        let arr2 = items.push(sum + 1);
        tmp3 = sum;
      } else {
        items[items.length - 1] = num + 1;
        tmp3 = num;
      }
      num = tmp3 + 1;
    } while (num < result1.length);
  }
  dependencyMap = 0;
  let obj = items(2076);
  const preprocessResult = obj.preprocess(result1);
  const EmojiStore = preprocessResult;
  const uint8Array = new Uint8Array(preprocessResult.length + 1);
  if (null != parserState.textExclusions) {
    let obj2;
    let num3;
    const str = "";
    if ("" !== parserState.textExclusions) {
      obj2 = /[^0-9A-Za-z\s\u00ff-\uffff]/;
    }
    let tmp9 = uint8Array;
    const str2 = " ";
    const str3 = ".";
    const str4 = ":";
    for (let num3 = 0; num3 < preprocessResult.length; num3 = num3 + 1) {
      let tmp10 = preprocessResult[num3];
      let isMatch = obj2.test(tmp10);
      let tmp12 = num3;
      if (!isMatch) {
        isMatch = preprocessResult.startsWith("\n\n", num3);
      }
      if (isMatch) {
        uint8Array[num3] = 1;
      }
      if (":" === tmp10) {
        let sum1 = num3 + 1;
        if (sum1 < preprocessResult.length) {
          let obj3 = /\S/;
          if (obj3.test(preprocessResult[sum1])) {
            let diff = num3 - 1;
            if (0 <= diff) {
              let obj4 = /\w/;
              if (obj4.test(preprocessResult[diff])) {
                uint8Array[diff] = 1;
                let diff1 = diff - 1;
                while (0 <= diff1) {
                  let obj5 = /\w/;
                  diff = diff1;
                  if (!obj5.test(preprocessResult[diff1])) {
                    break;
                  }
                }
              }
            }
          }
        }
      }
      if ("." === tmp10) {
        let diff2 = num3 - 1;
        if (0 <= diff2) {
          let obj6 = /[0-9]/;
          if (obj6.test(preprocessResult[diff2])) {
            uint8Array[diff2] = 1;
            let diff3 = diff2 - 1;
            while (0 <= diff3) {
              let obj7 = /[0-9]/;
              diff2 = diff3;
              if (!obj7.test(preprocessResult[diff3])) {
                break;
              }
            }
          }
        }
      }
      if ("\n" === tmp10) {
        let diff4 = num3 - 2;
        if (0 <= diff4) {
          if (" " === preprocessResult[diff4]) {
            if (" " === preprocessResult[diff4 + 1]) {
              uint8Array[diff4] = 1;
              let diff5 = diff4 - 1;
              while (0 <= diff5) {
                if (" " !== preprocessResult[diff5]) {
                  break;
                } else {
                  diff4 = diff5;
                  if (" " !== preprocessResult[diff5 + 1]) {
                    break;
                  }
                }
              }
            }
          }
        }
      }
    }
    if (null != parserState.textExclusions) {
      if ("" !== parserState.textExclusions) {
        const _RegExp = RegExp;
        const self = this;
        const self2 = this;
        const regExp = new RegExp(parserState.textExclusions, "g");
        let match = regExp.exec(preprocessResult);
        if (null != match) {
          do {
            uint8Array[match.index] = 1;
            regExp.lastIndex = match.index + 1;
            match = regExp.exec(preprocessResult);
          } while (null != match);
        }
      }
    }
    const _Uint32Array = Uint32Array;
    const self3 = this;
    const self4 = this;
    const uint32Array = new Uint32Array(preprocessResult.length + 1);
    uint32Array[preprocessResult.length] = preprocessResult.length;
    let diff6 = preprocessResult.length - 1;
    if (0 <= diff6) {
      do {
        let tmp24 = diff6;
        let tmp25 = diff6;
        if (1 !== uint8Array[diff6]) {
          tmp25 = uint32Array[diff6 + 1];
        }
        uint32Array[diff6] = tmp25;
        diff6 = diff6 - 1;
      } while (0 <= diff6);
    }
    obj8 = {
      matchText(arr) {
          const diff = EmojiStore.length - arr.length;
          items = [arr.slice(0, uint32Array[diff + 1] - diff)];
          return items;
        }
    };
    const merged = Object.assign(parserState);
    const arr3 = closure_24(result1, obj8);
    return arr3.map((source) => {
      closure_2 = closure_2 + source.source.length;
      let obj = { source: source.source, sourceOffsets: items.slice(closure_2, closure_2 + 1), content };
      items = [source];
      let closure_1 = UnicodeEmojisDefault.translateInlineEmojiToSurrogates;
      const f130522 = () => {

      };
      content = "";
      let closure_4 = [];
      const item = items.forEach((content) => {
        let regex;
        function handleEmoji(emojiContext, type, f130522) {
          if (null != f130522) {
            if ("customEmoticon" === type.type) {
              f130522(type.emoji, false);
            }
            if ("emoticon" === type.type) {
              const obj = closure_1_1(closure_1_2[20]);
              const result = obj.translateSurrogatesToInlineEmoji(type.content);
              let match = regex.exec(result);
              if (null !== match) {
                while (true) {
                  if (null != match[1]) {
                    if ("" !== match[1]) {
                      let byId;
                      if (emojiContext.emojiContext) {
                        emojiContext = emojiContext.emojiContext;
                        byId = emojiContext.getById(match[1]);
                      }
                      if (byId) {
                        let tmp11 = type.isShortcut || false;
                        let tmp12 = f130522(byId, tmp11);
                      }
                      match = regex.exec(result);
                      if (null === match) {
                        break;
                      }
                    }
                  }
                  let obj2 = closure_1_1(closure_1_2[20]);
                  byId = obj2.getByName(match[2]);
                }
              }
            }
          }
        }
        handleEmoji(isNotification, content, f130522);
        const tmp2 = f130522;
        if (typeof content.content === "string") {
          const type = content.type;
          if ("emoji" === type) {
            const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
            closure_4.push(obj3);
            closure_3 = closure_3 + content.content;
          } else {
            if ("codeBlock" !== type) {
              if ("inlineCode" !== type) {
                if ("mention" !== type) {
                  if ("roleMention" !== type) {
                    if ("gameMention" !== type) {
                      if ("channel" !== type) {
                        let tmp9 = closure_3;
                        closure_3 = closure_3 + closure_1(content.content);
                      }
                    }
                  }
                }
              }
            }
            if (true === isNotification.isNotification) {
              let tmp12 = closure_3;
              let tmp13 = parserState;
              let obj2 = parserState(closure_2_2[28]);
              closure_3 = closure_3 + obj2.isolate(content.content);
            } else {
              let tmp11 = closure_3;
              closure_3 = closure_3 + content.content;
            }
          }
        } else {
          const _Array = Array;
          if (content.content.constructor === Array) {
            const tmp24 = closure_2_26(content.content, isNotification, closure_1, tmp2);
            const emoji = tmp24.emoji;
            content = tmp24.content;
            for (const item10008 of emoji) {
              let obj = { position: closure_3.length + item10008.position, length: null, id: null };
              ({ length: obj.length, id: obj.id } = item10008);
              let arr2 = closure_4.push(obj);
              continue;
            }
            let tmp8 = closure_3;
            closure_3 = closure_3 + content;
          }
        }
      });
      return obj;
    });
  }
  obj2 = /[^0-9A-Za-z\s\u00c0-\uffff]/;
}
export { createParserState };
export function createParserStateCache() {
  function invalidate() {
    c1 = undefined;
  }
  let items = [GuildStore, GuildMemberStore, UserStore, GuildRoleStore, GuildChannelStore, PermissionStore, ChannelStore, RelationshipStore, ActiveJoinedThreadsStore, ];
  items[9] = items;
  let item = items.forEach((addChangeListener) => addChangeListener.addChangeListener(invalidate));
  let obj = {
    get(getGuildId, arr) {
      let tmp5Result;
      const tmp = null != c1 && require === getGuildId;
      if (!tmp) {
        require = getGuildId;
        c1 = createParserState(getGuildId);
      }
      const obj = { games: tmp5Result.map((id) => ({ id: id.id, text: id.name })) };
      const merged = Object.assign(c1);
      const tmp5 = require("module_12");
      if (null != arr) {
        const _Array = Array;
        items = Array.from(arr.values());
      } else {
        items = [];
      }
      tmp5Result = tmp5(items);
      return obj;
    },
    dispose() {
      const item = items.forEach((removeChangeListener) => removeChangeListener.removeChangeListener(invalidate));
      c1 = undefined;
    }
  };
  return obj;
}
