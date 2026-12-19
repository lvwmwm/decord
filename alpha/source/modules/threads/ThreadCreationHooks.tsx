// Module ID: 10062
// Function ID: 10063
// Name: ThreadCreationHooks
// Dependencies: [32, 5, 19, 9198, 502, 5151, 8349, 6235, 10063, 1113, 1071, 5304, 7845, 8722, 9289, 1114, 10064, 11, 1288, 8374, 5666, 5679, 10065, 8724, 1409, 6638, 10068, 8348, 5687, 6130, 5734, 572, 5306, 1088, 10907, 14493, 2]
// Exports: createThread, useCreateForumPostCommon, useCreateThreadCommon, usePrivateThreadMode

// Module 10062 (ThreadCreationHooks)
import HTTPUtils from "HTTPUtils" /* 1288 */;
import MessageConstants from "MessageConstants" /* 5304 */;
import ThreadHooks from "ThreadHooks" /* 7845 */;
import DraftStore from "DraftStore" /* 8349 */;
import MessageParserDefault from "MessageParser" /* 8722 */;
import SlowmodeStore from "SlowmodeStore" /* 10063 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ForumActivePostStore from "ForumActivePostStore" /* 9198 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import MessageStore from "MessageStore" /* 6235 */;
import ThreadConstants from "ThreadConstants" /* 1113 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let andDeleteMostRecentUserCreatedThreadId, c3, c4, channel, getChannel, id2;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let map1;
function getIsPrivate(threadSettingsDraft, privateThreadMode) {
  let tmp = privateThreadMode === obj.PrivateOnly;
  if (!tmp) {
    let flag = threadSettingsDraft.isPrivate;
    if (flag == null) {
      flag = false;
    }
    tmp = flag;
  }
  return tmp;
}
function getDefaultThreadName(stateFromStores, parentMessageId) {
  let message = null;
  if (null != parentMessageId) {
    message = MessageStore.getMessage(stateFromStores.id, parentMessageId);
  }
  let contentMessage;
  if (message != null) {
    contentMessage = message.getContentMessage();
  }
  let str;
  if (contentMessage != null) {
    const embeds = contentMessage.embeds;
    if (embeds != null) {
      const first = embeds[0];
      if (first != null) {
        str = first.rawTitle;
      }
    }
  }
  if (str == null) {
    str = "";
  }
  let str2;
  if (message != null) {
    const poll = message.poll;
    if (poll != null) {
      const question = poll.question;
      if (question != null) {
        str2 = question.text;
      }
    }
  }
  if (str2 == null) {
    str2 = "";
  }
  if ("" !== str) {
    let text = str;
    if (str.length > 40) {
      text = `${str.substring(0, 40)}...`;
    }
    return text;
  } else if ("" !== str2) {
    let text1 = str2;
    if (str2.length > 80) {
      text1 = `${str2.substring(0, 80)}...`;
    }
    return text1;
  } else {
    let str3;
    const unparse = MessageParserDefault.unparse;
    MessageParserDefault;
    const tmp17 = importDefault;
    if (contentMessage != null) {
      str3 = contentMessage.content;
    }
    if (str3 == null) {
      str3 = "";
    }
    const str4 = unparse(str3, stateFromStores.id, true);
    const tmp17Result = tmp17(9289);
    const str6 = tmp17Result(str4.split("\n")[0], true);
    let str7 = str6.replace(/^[ #-]+/, "");
    const items = [];
    const match = str7.match(/(?:\s|[!@#$%^&*()_\-+={}[\]:";'<>?,./])+/);
    while (null != match) {
      if (null == match.index) {
        break;
      } else {
        let arr = items.push(str7.substring(0, match.index));
        let arr3 = items.push(match[0]);
        str7 = str7.substring(match.index + match[0].length);
        continue;
      }
    }
    items.push(str7);
    const first1 = items[0];
    let num4 = 1;
    let tmp12 = first1;
    let arr2 = first1;
    if (1 < items.length) {
      const sum = tmp12 + items[num4];
      arr2 = tmp12;
      while (sum.length <= 40) {
        num4 = num4 + 1;
        tmp12 = sum;
        arr2 = sum;
        if (num4 >= items.length) {
          break;
        }
      }
    }
    let text2 = arr2;
    if (arr2.length > 40) {
      text2 = `${arr2.substring(0, 40)}...`;
    }
    return text2;
  }
}
function createThread_() {
  return obj(...arguments);
}
let obj = function _createThread_() {
  obj = _asyncToGenerator(async (arg0, arg1, file, arg3) => {
    let closure_8;
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_3 = arg3;
    let c10 = 0;
    let c11 = 0;
    let c9 = 0;
    return (async function(arg0, value, arg2, arg3) {
      let code5;
      let intl2;
      let intl3;
      let intl4;
      let intl5;
      let intl7;
      let intl8;
      let intl9;
      let reason;
      let string4Result;
      if (c11 === 2) {
        c11 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          let closure_4;
          c11 = 2;
          if (0 === c10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              return { value, done: true };
            } else {
              closure_3 = undefined;
              analyticsLocations = undefined;
              self = undefined;
              value = undefined;
              closure_4 = closure_0.isForumLikeChannel();
              c9 = 1;
              c10 = 3;
              c11 = 1;
              const obj5 = { value: closure_3(), done: false };
              return obj5;
            }
          } else {
            if (1 === c10) {
              c9 = 0;
              const body = tmp189.body;
              self = body == null;
              let code;
              if (!self) {
                code = body.code;
              }
              if (code === closure_135_14.TOO_MANY_THREADS) {
                let string3Result;
                self = closure_135_1(closure_135_2[30]);
                const show4 = self.show;
                const intl10 = closure_135_0(closure_135_2[15]).intl;
                const string3 = intl10.string;
                const t3 = closure_135_0(closure_135_2[15]).t;
                if (closure_4) {
                  string3Result = string3(t3.vWNFkx);
                } else {
                  string3Result = string3(t3["1KEdvB"]);
                }
                const obj6 = { title: string3Result, body: string4Result };
                const intl11 = closure_135_0(closure_135_2[15]).intl;
                const string4 = intl11.string;
                const t4 = closure_135_0(closure_135_2[15]).t;
                if (closure_4) {
                  string4Result = string4(t4.KGaiEK);
                } else {
                  string4Result = string4(t4.P0wT5S);
                }
                show4(obj6);
              } else {
                const body6 = tmp189.body;
                self = body6 == null;
                let code1;
                if (!self) {
                  code1 = body6.code;
                }
                if (code1 === closure_135_14.TOO_MANY_ANNOUNCEMENT_THREADS) {
                  self = closure_135_1(closure_135_2[30]);
                  const show3 = self.show;
                  const obj7 = { title: intl8.string(closure_135_0(closure_135_2[15]).t["1KEdvB"]), body: intl9.string(closure_135_0(closure_135_2[15]).t.jDMxz2) };
                  intl8 = closure_135_0(closure_135_2[15]).intl;
                  intl9 = closure_135_0(closure_135_2[15]).intl;
                  show3(obj7);
                } else {
                  const body7 = tmp189.body;
                  self = body7 == null;
                  let code2;
                  if (!self) {
                    code2 = body7.code;
                  }
                  if (code2 === closure_135_14.SLOWMODE_RATE_LIMITED) {
                    const retry_after = tmp189.body.retry_after;
                    c4 = retry_after;
                    if (retry_after == null) {
                      c4 = 0;
                    }
                    analyticsLocations = c4;
                    if (analyticsLocations > 0) {
                      self = closure_135_1(closure_135_2[31]);
                      const dispatch = self.dispatch;
                      const obj8 = { type: "SLOWMODE_SET_COOLDOWN", channelId: closure_0.id, slowmodeType: closure_135_11.CreateThread, cooldownMs: analyticsLocations * closure_135_1(closure_135_2[33]).Millis.SECOND };
                      dispatch(obj8);
                    }
                  } else if (429 === tmp189.status) {
                    let string2Result;
                    self = closure_135_1(closure_135_2[30]);
                    const show2 = self.show;
                    const intl6 = closure_135_0(closure_135_2[15]).intl;
                    const string2 = intl6.string;
                    const t2 = closure_135_0(closure_135_2[15]).t;
                    if (closure_4) {
                      string2Result = string2(t2.vWNFkx);
                    } else {
                      string2Result = string2(t2["1KEdvB"]);
                    }
                    const obj9 = { title: string2Result, body: intl7.string(closure_135_0(closure_135_2[15]).t.Whhv4w) };
                    intl7 = closure_135_0(closure_135_2[15]).intl;
                    show2(obj9);
                  } else {
                    self = closure_135_12;
                    const body8 = tmp189.body;
                    let code3;
                    const has = closure_135_12.has;
                    if (body8 != null) {
                      code3 = body8.code;
                    }
                    if (has(code3)) {
                      throw tmp189;
                    } else {
                      const body2 = tmp64.body;
                      self = undefined;
                      if (body2 != null) {
                        self = body2.code;
                      }
                      if (self === closure_135_14.INVALID_FORM_BODY) {
                        self = tmp189.body;
                        let name;
                        if (self != null) {
                          self = self.errors;
                          if (self != null) {
                            name = self.name;
                          }
                        }
                        if (null != name) {
                          throw tmp189;
                        }
                      }
                      const body3 = tmp189.body;
                      self = undefined;
                      if (body3 != null) {
                        self = body3.code;
                      }
                      if (self === closure_135_14.UNKNOWN_SESSION) {
                        throw tmp189;
                      } else {
                        self = closure_135_13.has;
                        const body9 = tmp189.body;
                        let code4;
                        if (body9 != null) {
                          code4 = body9.code;
                        }
                        if (self(code4)) {
                          if (null != file) {
                            const body10 = tmp189.body;
                            self = undefined;
                            if (body10 != null) {
                              self = body10.code;
                            }
                            if (self === closure_135_14.EXPLICIT_CONTENT) {
                              const obj11 = closure_135_0(closure_135_2[34]);
                              self = obj11.createNonce();
                              const tmp105 = null != tmp189.body.attachments && tmp189.body.attachments.length > 0;
                              if (tmp105) {
                                const obj10 = { type: "MESSAGE_EXPLICIT_CONTENT_FP_CREATE", messageId: self, channelId: closure_0.id, attachments: tmp189.body.attachments };
                                const obj12 = closure_135_1(closure_135_2[31]);
                                obj12.dispatch(obj10);
                                closure_135_1(closure_135_2[35])(closure_0.id, self);
                              }
                            } else {
                              self = closure_135_0(closure_135_2[26]).handleUploadMessageAttachmentsErrors;
                              const obj13 = { file, guildId: closure_0.getGuildId(), analyticsLocations, code: code5, reason };
                              closure_135_0(closure_135_2[26]);
                              analyticsLocations = closure_1;
                              if (closure_1 == null) {
                                analyticsLocations = [];
                              }
                              const body4 = tmp189.body;
                              code5 = undefined;
                              if (body4 != null) {
                                code5 = body4.code;
                              }
                              const body5 = tmp189.body;
                              reason = undefined;
                              if (body5 != null) {
                                reason = body5.reason;
                              }
                              self(obj13);
                            }
                          }
                          self = this;
                          const self2 = this;
                          c11 = 3;
                          const obj14 = {
                            value: new Promise((arg0, fn) => {
                                                  closure_0 = arg0;
                                                  closure_1 = fn;
                                                  if (null == closure_1_8.body) {
                                                    fn();
                                                  }
                                                  const result = self.addConditionalChangeListener(() => {
                                                    andDeleteMostRecentUserCreatedThreadId = andDeleteMostRecentUserCreatedThreadId.getAndDeleteMostRecentUserCreatedThreadId();
                                                    if (null != andDeleteMostRecentUserCreatedThreadId) {
                                                      channel = channel.getChannel(andDeleteMostRecentUserCreatedThreadId);
                                                      if (null == channel) {
                                                        closure_1();
                                                      } else {
                                                        closure_0(channel);
                                                      }
                                                      return false;
                                                    }
                                                  });
                                                }),
                            done: true
                          };
                          return obj14;
                        } else {
                          self = closure_135_1(closure_135_2[30]).show;
                          const obj15 = { title: intl4.string(closure_135_0(closure_135_2[15]).t.j2d6Km), body: intl5.string(closure_135_0(closure_135_2[15]).t.fEptJP) };
                          closure_135_1(closure_135_2[30]);
                          intl4 = closure_135_0(closure_135_2[15]).intl;
                          intl5 = closure_135_0(closure_135_2[15]).intl;
                          self(obj15);
                        }
                      }
                    }
                  }
                }
              }
            } else if (2 === c10) {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else {
                c9 = 2;
                self = closure_135_1(closure_135_2[29]);
                c10 = 5;
                c11 = 1;
                const obj17 = { channelId: value.id, limit: closure_135_19 };
                const obj18 = { value: self.fetchMessages(obj17), done: false };
                return obj18;
              }
            } else if (3 === c10) {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 0;
                c11 = 3;
                return { value, done: true };
              } else {
                closure_3 = value;
                if (null == value.body) {
                  self = closure_135_1(closure_135_2[30]);
                  const show = self.show;
                  const obj20 = { title: intl2.string(closure_135_0(closure_135_2[15]).t.j2d6Km), body: intl3.string(closure_135_0(closure_135_2[15]).t.fEptJP) };
                  intl2 = closure_135_0(closure_135_2[15]).intl;
                  intl3 = closure_135_0(closure_135_2[15]).intl;
                  show(obj20);
                } else {
                  let XkUoBb;
                  self = closure_135_1(closure_135_2[31]).dispatch;
                  const obj21 = { type: "SLOWMODE_RESET_COOLDOWN", slowmodeType: closure_135_11.CreateThread, channelId: closure_0.id };
                  closure_135_1(closure_135_2[31]);
                  self(obj21);
                  let tmp9 = closure_4;
                  if (tmp9) {
                    tmp9 = null != closure_3.body.message;
                  }
                  if (tmp9) {
                    self = closure_135_0(closure_135_2[20]);
                    self.fireSurveyAction(closure_135_0(closure_135_2[21]).SurveyActionTypes.FORUM_POST_CREATED);
                  }
                  const obj22 = { type: "THREAD_CREATE_LOCAL", channelId: closure_3.body.id };
                  const obj3 = closure_135_1(closure_135_2[31]);
                  obj3.dispatch(obj22);
                  self = closure_135_0(closure_135_2[32]).AccessibilityAnnouncer;
                  const announce = self.announce;
                  const intl = closure_135_0(closure_135_2[15]).intl;
                  const string = intl.string;
                  const t = closure_135_0(closure_135_2[15]).t;
                  if (closure_4) {
                    XkUoBb = t.zDAG2N;
                  } else {
                    XkUoBb = t.XkUoBb;
                  }
                  announce(string(XkUoBb));
                }
                c9 = 0;
              }
            } else {
              if (4 === c10) {
                c9 = 0;
              } else if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 0;
                c11 = 3;
                return { value, done: true };
              } else {
                c9 = 0;
              }
              c11 = 3;
              return { value, done: true };
            }
            self = Promise;
            const self3 = this;
            const self4 = this;
            c10 = 2;
            c11 = 1;
            const obj24 = {
              value: new Promise((arg0, fn) => {
                      closure_0 = arg0;
                      if (null == closure_3.body) {
                        fn();
                      }
                      const result = closure_1_8.addConditionalChangeListener(() => {
                        channel = channel.getChannel(closure_2_3.body.id);
                        if (null != channel) {
                          closure_0(channel);
                          return false;
                        }
                      });
                    }),
              done: false
            };
            return obj24;
          }
        } catch (tmp189) {
          if (0 === c9) {
            c11 = 3;
            throw tmp189;
          } else if (1 === tmp191) {
            c10 = 1;
          } else {
            c10 = 4;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const DraftType = DraftStore.DraftType;
const SlowmodeType = SlowmodeStore.SlowmodeType;
({ FORUM_POST_CREATION_AUTOMOD_ERRORS: closure_12, FORUM_POST_CREATION_UPLOAD_ERRORS: map1 } = ThreadConstants);
({ AbortCodes: closure_14, AnalyticEvents: closure_15, ChannelTypes: closure_16, Endpoints: closure_17, LoggingInviteTypes: closure_18, MAX_MESSAGES_PER_CHANNEL: closure_19, MessageFlags: closure_20 } = Constants);
const MessageSendLocation = MessageConstants.MessageSendLocation;
obj = { Disabled: 1, [1]: "Disabled", Enabled: 2, [2]: "Enabled", PrivateOnly: 3, [3]: "PrivateOnly" };
let result = size.fileFinishedImporting("modules/threads/ThreadCreationHooks.tsx");

export const PrivateThreadMode = obj;
export function usePrivateThreadMode(parentChannel) {
  let Disabled;
  obj = ThreadHooks;
  const canStartPublicThread = obj.useCanStartPublicThread(parentChannel);
  const obj2 = ThreadHooks;
  if (obj2.useCanStartPrivateThread(parentChannel)) {
    Disabled = canStartPublicThread ? tmp2.Enabled : tmp2.PrivateOnly;
  } else {
    Disabled = tmp2.Disabled;
  }
  return Disabled;
}
export { getIsPrivate };
export { getDefaultThreadName };
export function useCreateThreadCommon(parentChannel) {
  parentChannel = parentChannel.parentChannel;
  const parentMessageId = parentChannel.parentMessageId;
  const threadSettings = parentChannel.threadSettings;
  const privateThreadMode = parentChannel.privateThreadMode;
  let _location = parentChannel.location;
  const onThreadCreated = parentChannel.onThreadCreated;
  const useDefaultThreadName = parentChannel.useDefaultThreadName;
  const uploadHandler = parentChannel.uploadHandler;
  const useCallback = onThreadCreated.useCallback;
  let closure_0 = _location((arg0, arg1, arg2) => {
    let closure_4;
    let constants;
    closure_0 = arg0;
    let closure_1 = arg1;
    let name = arg2;
    let c6 = 0;
    let c7 = 0;
    return (function*(arg0, value, arg2) {
      const sendMessage2 = function sendMessage(id, arg1, items1, arg3, c7) {
        if (null != c7) {
          if (null != arg3) {
            if (arg3.length > 0) {
              c7(id, arg3, arg1, items1);
            }
          }
        }
        if (null != items1) {
          let sendStickersResult;
          if (items1.length > 0) {
            id2 = id.id;
            const sendStickers = closure_1_1(name[29]).sendStickers;
            const obj2 = { location: constants.THREAD_CREATION };
            const tmp6 = closure_1_1(name[29]);
            const obj3 = closure_1_1(name[13]);
            sendStickersResult = sendStickers(id2, items1, obj3.parse(id, arg1), obj2);
          }
          return sendStickersResult;
        }
        id = id.id;
        const sendMessage = closure_1_1(name[29]).sendMessage;
        closure_1_1(name[29]);
        obj = closure_1_1(name[13]);
        const obj4 = { location: constants.THREAD_CREATION };
        sendStickersResult = sendMessage(id, obj.parse(id, arg1), undefined, obj4);
      };
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          let flag;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_5 = tmp2;
              let stringResult;
              let autoArchiveDuration;
              id = undefined;
              id2 = undefined;
              flag = null == closure_1 || true;
              _location = closure_2_23(name, c3);
              name = name.name;
              c3 = name;
              if (name == null) {
                c3 = "";
              }
              stringResult = c3;
              if ("" === c3) {
                const tmp34 = c6;
                if (tmp34) {
                  stringResult = closure_2_24(user, tmp72);
                  if ("" === stringResult) {
                    const intl = user(threadSettings[15]).intl;
                    stringResult = intl.string(user(threadSettings[15]).t["7Xm5QI"]);
                  }
                }
              }
              let obj4 = user(threadSettings[16]);
              autoArchiveDuration = obj4.getAutoArchiveDuration(user);
              getChannel = getChannel.getChannel;
              const obj5 = parentMessageId(threadSettings[17]);
              id = getChannel(obj5.castMessageIdAsChannelId(tmp72));
              c6 = 1;
              c7 = 1;
              const obj7 = {
                value: closure_2_25(user, [], undefined, () => {
                          let PRIVATE_THREAD;
                          let result;
                          let tmp3;
                          let tmp7Result;
                          if (null != closure_2_1) {
                            result = closure_3_17.CHANNEL_MESSAGE_THREADS(user.id, tmp);
                            tmp3 = user;
                          } else {
                            tmp3 = user;
                            result = closure_3_17.CHANNEL_THREADS(user.id);
                          }
                          const HTTP = closure_0(closure_2[18]).HTTP;
                          const request = { url: result, body: obj, rejectWithError: tmp7Result.rejectWithMigratedError() };
                          const post = HTTP.post;
                          obj = { name, type: PRIVATE_THREAD, auto_archive_duration, location: _location };
                          const tmp7 = closure_0;
                          const tmp8 = closure_2;
                          if (closure_1_4) {
                            PRIVATE_THREAD = constants.PRIVATE_THREAD;
                          } else {
                            PRIVATE_THREAD = tmp3.type === constants.GUILD_ANNOUNCEMENT ? tmp9.ANNOUNCEMENT_THREAD : tmp9.PUBLIC_THREAD;
                          }
                          tmp7Result = tmp7(tmp8[18]);
                          return post(request);
                        }),
                done: false
              };
              return obj7;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            return { value, done: true };
          } else {
            id2 = value;
            let id1;
            id = id2.id;
            if (id != null) {
              id1 = id.id;
            }
            if (id !== id1) {
              const obj9 = parentMessageId(threadSettings[19]);
              obj9.clearDraft(user.id, closure_2_9.ThreadSettings);
              const obj10 = parentMessageId(threadSettings[19]);
              obj10.clearDraft(user.id, closure_2_9.FirstThreadMessage);
              if (closure_5 != null) {
                let tmp7 = _location;
                let tmp8 = id2;
                tmp68(id2);
              }
              const tmp11 = flag;
              if (tmp11) {
                !sendMessage2(id2, user, closure_1, name, c7);
                obj = user(threadSettings[20]);
                obj.fireSurveyAction(user(threadSettings[21]).SurveyActionTypes.THREAD_CREATED);
              }
            }
            let obj2 = parentMessageId(threadSettings[22]);
            obj2.clearAll(user.id, closure_2_9.FirstThreadMessage);
            c7 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp50) {
          c7 = 3;
          throw tmp50;
        }
      }
    })();
  });
  const items = [parentChannel, parentMessageId, threadSettings, onThreadCreated, privateThreadMode, _location, useDefaultThreadName, uploadHandler];
  return useCallback(function() {
    return closure_0(...arguments);
  }, items);
}
export function createThread(arg0, name, type, auto_archive_duration, _location) {
  const id = arg0;
  return createThread_(arg0, [], undefined, () => {
    let obj3;
    const HTTP = HTTPUtils.HTTP;
    const request = { url: authStore4.CHANNEL_THREADS(id.id), body: obj, rejectWithError: obj3.rejectWithMigratedError() };
    const post = HTTP.post;
    obj = { name, type, auto_archive_duration, location: _location };
    obj3 = HTTPUtils;
    return post(request);
  });
}
export function useCreateForumPostCommon(parentChannel) {
  parentChannel = parentChannel.parentChannel;
  const name = parentChannel.name;
  const appliedTags = parentChannel.appliedTags;
  let analyticsLocations = parentChannel.analyticsLocations;
  const onThreadCreated = parentChannel.onThreadCreated;
  const upload = parentChannel.upload;
  const activityAction = parentChannel.activityAction;
  let applicationId = parentChannel.applicationId;
  let voiceChatEnabled = parentChannel.voiceChatEnabled;
  const useCallback = upload.useCallback;
  let closure_0 = onThreadCreated((arg0, arg1, applied_tags) => {
    let closure_5;
    let closure_6;
    closure_0 = arg0;
    let user = arg1;
    let c8 = 0;
    let c9 = 0;
    let c7 = 0;
    return (function*(arg0, value, arg2) {
      let obj9;
      let sessionId;
      let tmp3;
      let tmp83;
      function buildMessageActivity(activity) {
        let activity2;
        let id;
        activity = activity.activity;
        let session_id;
        if (activity != null) {
          session_id = activity.session_id;
        }
        if (null == session_id) {
          session_id = sessionId.getSessionId();
        }
        let tmp3 = null;
        if (null != session_id) {
          obj = { type: activity.type, session_id, target_user_id: null, party_id: id };
          ({ targetUserId: obj.target_user_id, activity: activity2 } = activity);
          id = undefined;
          if (activity2 != null) {
            const party = activity2.party;
            if (party != null) {
              id = party.id;
            }
          }
          tmp3 = obj;
        }
        return tmp3;
      }
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        let tmp90;
        try {
          let obj8;
          let closure_4;
          let tmp;
          let file;
          let code;
          let reason;
          let createThread;
          c9 = 2;
          if (0 === voiceChatEnabled) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else {
              let tmp74 = closure_0;
              let uploaderFile;
              user = undefined;
              applied_tags = undefined;
              obj8 = undefined;
              closure_4 = undefined;
              tmp = undefined;
              tmp90 = undefined;
              file = undefined;
              code = undefined;
              reason = undefined;
              createThread = function createThread() {
                let url;
                return closure_3_25(closure_2_0, analyticsLocations, uploaderFile, () => {
                  let obj2;
                  const HTTP = closure_3_0(applied_tags[18]).HTTP;
                  const request = { url, body, rejectWithError: obj2.rejectWithMigratedError() };
                  const post = HTTP.post;
                  obj2 = closure_3_0(applied_tags[18]);
                  return post(request);
                });
              };
              let num10 = 0;
              const tmp114 = user;
              const tmp118 = closure_2_3(name(appliedTags[23])(closure_0), 2);
              if (tmp118[0]) {
                const obj12 = closure_0(appliedTags[24]);
                num10 = obj12.addFlag(0, constants4.SUPPRESS_NOTIFICATIONS);
                tmp74 = tmp119;
              }
              const obj13 = closure_0(appliedTags[16]);
              const autoArchiveDuration = obj13.getAutoArchiveDuration(closure_0, null);
              applied_tags = closure_2_17.CHANNEL_THREADS(closure_0.id) + "?use_nested_fields=true";
              obj8 = { name: user, auto_archive_duration: autoArchiveDuration, applied_tags, message: obj9 };
              obj9 = { content: tmp74, sticker_ids: tmp114, flags: tmp83 };
              tmp83 = undefined;
              if (0 !== num10) {
                tmp83 = num10;
              }
              let tmp85 = null;
              if (null != tmp90) {
                tmp85 = buildMessageActivity(tmp84);
              }
              closure_4 = tmp85;
              message = null != tmp85 && null != tmp84;
              if (message) {
                message = obj8.message;
                let activity = tmp84.activity;
                let application_id;
                if (activity != null) {
                  application_id = activity.application_id;
                }
                message.application_id = application_id;
                obj8.message.activity = tmp85;
              }
              if (null != applied_tags) {
                if (applied_tags.length > 0) {
                  applicationId = 1;
                  voiceChatEnabled = 3;
                  c9 = 1;
                  const obj10 = { value: tmp(applied_tags), done: false };
                  return obj10;
                }
              }
            }
          } else if (1 === voiceChatEnabled) {
            applicationId = 0;
            let closure_11 = tmp90;
            tmp90 = closure_11;
            file = tmp90.file;
            code = tmp90.code;
            reason = tmp90.reason;
            const obj11 = { file, guildId: message, analyticsLocations, code, reason };
            const handleUploadMessageAttachmentsErrors = closure_0(appliedTags[26]).handleUploadMessageAttachmentsErrors;
            closure_0(appliedTags[26]);
            message = closure_0.getGuildId();
            if (analyticsLocations == null) {
              analyticsLocations = [];
            }
            message = reason;
            const result = handleUploadMessageAttachmentsErrors(obj11);
            throw closure_11;
          } else if (2 === voiceChatEnabled) {
            applicationId = 0;
            body = tmp90;
            code = undefined;
            if (body != null) {
              body = body.body;
              if (body != null) {
                code = body.code;
              }
            }
            if (code === constants.UNKNOWN_SESSION) {
              if (null != closure_4) {
                delete obj8.message[tmp97];
                delete obj8.message[tmp98];
                voiceChatEnabled = 5;
                c9 = 1;
                const obj14 = { value: createThread(), done: false };
                return obj14;
              }
            }
            throw body;
          } else if (3 === voiceChatEnabled) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              applicationId = 0;
              c9 = 3;
              return { value, done: true };
            } else {
              tmp = value;
              uploaderFile = tmp.uploaderFile;
              const files = tmp.files;
              obj8.message.attachments = files.map((item, index) => {
                obj = closure_1_0(applied_tags[25]);
                return obj.getAttachmentPayload(item, index);
              });
              applicationId = 0;
            }
          } else {
            if (4 === voiceChatEnabled) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                applicationId = 0;
                c9 = 3;
                return { value, done: true };
              } else {
                user = value;
                applicationId = 0;
              }
            } else if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              user = value;
            }
            let obj2 = name(appliedTags[19]);
            obj2.clearDraft(closure_0.id, closure_2_9.ThreadSettings);
            const obj3 = name(appliedTags[19]);
            obj3.clearDraft(closure_0.id, closure_2_9.FirstThreadMessage);
            const obj4 = name(appliedTags[22]);
            obj4.clearAll(closure_0.id, closure_2_9.FirstThreadMessage);
            message = voiceChatEnabled;
            const obj17 = { guildId: closure_0.guild_id, channelId: closure_0.id, postId: user.id, applicationId, voiceChatEnabled };
            const obj5 = closure_0(appliedTags[27]);
            const result1 = obj5.trackForumPostCreated(obj17);
            if (null != obj8.message.application_id) {
              const obj18 = { location: constants5.THREAD_CREATION, invite_type: constants3.APPLICATION, application_id: obj8.message.application_id, guild_id: closure_0.getGuildId(), channel_id: user.id, message_id: user.id };
              const trackWithMetadata = name(appliedTags[28]).trackWithMetadata;
              const INVITE_SENT = constants2.INVITE_SENT;
              name(appliedTags[28]);
              trackWithMetadata(INVITE_SENT, obj18);
            }
            if (message != null) {
              tmp29(user);
            }
            c9 = 3;
            return { value: user, done: true };
          }
          applicationId = 2;
          voiceChatEnabled = 4;
          c9 = 1;
          const obj20 = { value: createThread(), done: false };
          return obj20;
        } catch (tmp90) {
          if (0 === applicationId) {
            c9 = 3;
            throw tmp90;
          } else if (1 === tmp92) {
            voiceChatEnabled = 1;
          } else {
            voiceChatEnabled = 2;
          }
        }
      }
    })();
  });
  const items = [parentChannel, name, appliedTags, onThreadCreated, analyticsLocations, upload, activityAction, voiceChatEnabled, applicationId];
  return useCallback(function() {
    return closure_0(...arguments);
  }, items);
}
