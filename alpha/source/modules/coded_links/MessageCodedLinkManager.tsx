// Module ID: 20388
// Function ID: 20389
// Name: MessageCodedLinkManager
// Dependencies: [32, 5, 6066, 8303, 6168, 5145, 1082, 5859, 5863, 13048, 8031, 20389, 8590, 20390, 12380, 20391, 20392, 7619, 20393, 20394, 2]

// Module 20388 (MessageCodedLinkManager)
import Constants from "Constants" /* 1082 */;
import findCodedLinksDefault from "findCodedLinks" /* 5859 */;
import CodedLink from "CodedLink" /* 5863 */;
import resolveMessageInvite from "resolveMessageInvite" /* 20393 */;
import setupLoadFromMessageManagerHandlersDefault from "setupLoadFromMessageManagerHandlers" /* 20394 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GuildTemplateStore from "GuildTemplateStore" /* 6066 */;
import ChannelSectionStore from "ChannelSectionStore" /* 8303 */;
import MessageStore from "MessageStore" /* 6168 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;
import size from "module_2" /* 2 */;

let c0, c1, c2;

function resolveMessageCodedLinks(content) {
  content = content.content;
  if (content == null) {
    content = null;
  }
  let channel_id = content.channel_id;
  let arr = findCodedLinksDefault(content);
  let tmp2 = null != arr;
  if (tmp2) {
    tmp2 = 0 !== arr.length;
  }
  if (tmp2) {
    let item = arr.forEach((item) => {
      let code;
      let type;
      ({ type, code } = item);
      const tmp2 = closure_2_2;
      if (content(closure_2_2[8]).CodedLinkType.INVITE !== type) {
        if (content(tmp2[8]).CodedLinkType.TEMPLATE === type) {
          const tmp13 = closure_2_4;
          const tmpResult = content(tmp2[9]);
          const result = tmpResult.queueMessageLinkFetch(closure_2_4(function*(arg0, value) {
            let v1;
            if (c0 === 2) {
              c0 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp2 === 3) {
              if (arg0 === 1) {
                throw value;
              } else if (arg0 === 2) {
                const obj3 = { value, done: true };
                return obj3;
              } else {
                return { value: "IconComponent", done: "IconComponent" };
              }
            } else {
              try {
                c0 = 2;
                if (0 === c1) {
                  if (arg0 === 1) {
                    c0 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c0 = 3;
                    const obj4 = { value, done: true };
                    return obj4;
                  } else {
                    const tmp5 = code;
                    if (null == guildTemplate.getGuildTemplate(code)) {
                      const obj2 = c1(closure_1_2[10]);
                      c1 = 1;
                      c0 = 1;
                      const obj5 = { value: obj2.resolveGuildTemplate(tmp5), done: false };
                      return obj5;
                    }
                  }
                } else if (arg0 === 1) {
                  c0 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c0 = 3;
                  const obj = { value, done: true };
                  return obj;
                }
                c0 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } catch (tmp9) {
                c0 = 3;
                throw tmp9;
              }
            }
          }));
        } else if (content(tmp2[8]).CodedLinkType.BUILD_OVERRIDE !== type) {
          if (content(tmp2[8]).CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
            if (content(tmp2[8]).CodedLinkType.EVENT !== type) {
              if (content(tmp2[8]).CodedLinkType.CHANNEL_LINK !== type) {
                if (content(tmp2[8]).CodedLinkType.ACTIVITY_BOOKMARK !== type) {
                  if (content(tmp2[8]).CodedLinkType.EMBEDDED_ACTIVITY_INVITE !== type) {
                    if (content(tmp2[8]).CodedLinkType.GUILD_PRODUCT !== type) {
                      if (content(tmp2[8]).CodedLinkType.SERVER_SHOP !== type) {
                        if (content(tmp2[8]).CodedLinkType.QUESTS_EMBED !== type) {
                          if (content(tmp2[8]).CodedLinkType.APP_DIRECTORY_STOREFRONT !== type) {
                            if (content(tmp2[8]).CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU !== type) {
                              if (content(tmp2[8]).CodedLinkType.APP_OAUTH2_LINK !== type) {
                                if (content(tmp2[8]).CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                  if (content(tmp2[8]).CodedLinkType.EXPERIMENT !== type) {
                                    if (content(tmp2[8]).CodedLinkType.GAME_PROFILE !== type) {
                                      if (content(tmp2[8]).CodedLinkType.GAME_SERVER_SHARE !== type) {
                                        if (content(tmp2[8]).CodedLinkType.CONJURE_PROJECT !== type) {
                                          if (content(tmp2[8]).CodedLinkType.USER_WISHLIST !== type) {
                                            if (content(tmp2[8]).CodedLinkType.USER_PROFILE === type) {
                                              closure_2_1(tmp2[11])(code, channel_id);
                                            } else if (content(tmp2[8]).CodedLinkType.GAME_ORGANIZATION_INVITE === type) {
                                              const tmpResult3 = content(tmp2[12]);
                                              if (tmpResult3.getLinkedGameOrgInvitesEnabled("MessageCodedLinkManager")) {
                                                const tmpResult4 = content(tmp2[9]);
                                                const result1 = tmpResult4.queueMessageLinkFetch(closure_2_4(function*(arg0, value) {
                                                  let closure_0;
                                                  let v1;
                                                  if (c2 === 2) {
                                                    c2 = 3;
                                                    throw new TypeError("Generator functions may not be called on executing generators");
                                                  } else if (tmp2 === 3) {
                                                    if (arg0 === 1) {
                                                      throw value;
                                                    } else if (arg0 === 2) {
                                                      const obj2 = { value, done: true };
                                                      return obj2;
                                                    } else {
                                                      return { value: "IconComponent", done: "IconComponent" };
                                                    }
                                                  } else {
                                                    try {
                                                      c2 = 2;
                                                      if (0 === c1) {
                                                        if (arg0 === 1) {
                                                          c2 = 3;
                                                          throw value;
                                                        } else if (arg0 === 2) {
                                                          c2 = 3;
                                                          const obj3 = { value, done: true };
                                                          return obj3;
                                                        } else {
                                                          const useGameOrganizationInviteFetch = tmp3(c2[13]).useGameOrganizationInviteFetch;
                                                          const items = [code];
                                                          c1 = 1;
                                                          c2 = 1;
                                                          const obj4 = { value: useGameOrganizationInviteFetch.fetchMany(items), done: false };
                                                          return obj4;
                                                        }
                                                      } else if (arg0 === 1) {
                                                        c2 = 3;
                                                        throw value;
                                                      } else if (arg0 === 2) {
                                                        c2 = 3;
                                                        const obj = { value, done: true };
                                                        return obj;
                                                      } else {
                                                        const promise = c1(c2[14])(closure_128_0);
                                                        promise.catch(closure_1_9);
                                                        c2 = 3;
                                                        return { value: "IconComponent", done: "IconComponent" };
                                                      }
                                                    } catch (tmp13) {
                                                      c2 = 3;
                                                      throw tmp13;
                                                    }
                                                  }
                                                }));
                                              }
                                            } else {
                                              if (content(tmp2[8]).CodedLinkType.SOCIAL_LAYER_STOREFRONT !== type) {
                                                if (content(tmp2[8]).CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP !== type) {
                                                  if (content(tmp2[8]).CodedLinkType.APP_DIRECTORY_PROFILE === type) {
                                                    let tmp5 = closure_2_1(tmp2[16])(code);
                                                  } else {
                                                    const tmp3 = globalThis;
                                                    const _Error = Error;
                                                    const _HermesInternal = HermesInternal;
                                                    throw Error("Unknown coded link type: " + type);
                                                  }
                                                }
                                              }
                                              closure_2_1(tmp2[15])(type, code);
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });
  }
  const message_snapshots = content.message_snapshots;
  if (message_snapshots != null) {
    const item1 = message_snapshots.forEach((message) => {
      const channel_id = content.channel_id;
      const arr = findCodedLinksDefault(message.message.content);
      let tmp = null != arr;
      if (tmp) {
        tmp = 0 !== arr.length;
      }
      if (tmp) {
        const item = arr.forEach((item) => {
          let code;
          let type;
          ({ type, code } = item);
          const tmp2 = closure_2_2;
          if (content(closure_2_2[8]).CodedLinkType.INVITE !== type) {
            if (content(tmp2[8]).CodedLinkType.TEMPLATE === type) {
              const tmp13 = closure_2_4;
              const tmpResult = content(tmp2[9]);
              const result = tmpResult.queueMessageLinkFetch(closure_2_4(function*(arg0, value) {
                let v1;
                if (c0 === 2) {
                  c0 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp2 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                } else {
                  try {
                    c0 = 2;
                    if (0 === c1) {
                      if (arg0 === 1) {
                        c0 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c0 = 3;
                        const obj4 = { value, done: true };
                        return obj4;
                      } else {
                        const tmp5 = code;
                        if (null == guildTemplate.getGuildTemplate(code)) {
                          const obj2 = c1(closure_1_2[10]);
                          c1 = 1;
                          c0 = 1;
                          const obj5 = { value: obj2.resolveGuildTemplate(tmp5), done: false };
                          return obj5;
                        }
                      }
                    } else if (arg0 === 1) {
                      c0 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c0 = 3;
                      const obj = { value, done: true };
                      return obj;
                    }
                    c0 = 3;
                    return { value: "IconComponent", done: "IconComponent" };
                  } catch (tmp9) {
                    c0 = 3;
                    throw tmp9;
                  }
                }
              }));
            } else if (content(tmp2[8]).CodedLinkType.BUILD_OVERRIDE !== type) {
              if (content(tmp2[8]).CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
                if (content(tmp2[8]).CodedLinkType.EVENT !== type) {
                  if (content(tmp2[8]).CodedLinkType.CHANNEL_LINK !== type) {
                    if (content(tmp2[8]).CodedLinkType.ACTIVITY_BOOKMARK !== type) {
                      if (content(tmp2[8]).CodedLinkType.EMBEDDED_ACTIVITY_INVITE !== type) {
                        if (content(tmp2[8]).CodedLinkType.GUILD_PRODUCT !== type) {
                          if (content(tmp2[8]).CodedLinkType.SERVER_SHOP !== type) {
                            if (content(tmp2[8]).CodedLinkType.QUESTS_EMBED !== type) {
                              if (content(tmp2[8]).CodedLinkType.APP_DIRECTORY_STOREFRONT !== type) {
                                if (content(tmp2[8]).CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU !== type) {
                                  if (content(tmp2[8]).CodedLinkType.APP_OAUTH2_LINK !== type) {
                                    if (content(tmp2[8]).CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                      if (content(tmp2[8]).CodedLinkType.EXPERIMENT !== type) {
                                        if (content(tmp2[8]).CodedLinkType.GAME_PROFILE !== type) {
                                          if (content(tmp2[8]).CodedLinkType.GAME_SERVER_SHARE !== type) {
                                            if (content(tmp2[8]).CodedLinkType.CONJURE_PROJECT !== type) {
                                              if (content(tmp2[8]).CodedLinkType.USER_WISHLIST !== type) {
                                                if (content(tmp2[8]).CodedLinkType.USER_PROFILE === type) {
                                                  closure_2_1(tmp2[11])(code, channel_id);
                                                } else if (content(tmp2[8]).CodedLinkType.GAME_ORGANIZATION_INVITE === type) {
                                                  const tmpResult3 = content(tmp2[12]);
                                                  if (tmpResult3.getLinkedGameOrgInvitesEnabled("MessageCodedLinkManager")) {
                                                    const tmpResult4 = content(tmp2[9]);
                                                    const result1 = tmpResult4.queueMessageLinkFetch(closure_2_4(function*(arg0, value) {
                                                      let closure_0;
                                                      let v1;
                                                      if (c2 === 2) {
                                                        c2 = 3;
                                                        throw new TypeError("Generator functions may not be called on executing generators");
                                                      } else if (tmp2 === 3) {
                                                        if (arg0 === 1) {
                                                          throw value;
                                                        } else if (arg0 === 2) {
                                                          const obj2 = { value, done: true };
                                                          return obj2;
                                                        } else {
                                                          return { value: "IconComponent", done: "IconComponent" };
                                                        }
                                                      } else {
                                                        try {
                                                          c2 = 2;
                                                          if (0 === c1) {
                                                            if (arg0 === 1) {
                                                              c2 = 3;
                                                              throw value;
                                                            } else if (arg0 === 2) {
                                                              c2 = 3;
                                                              const obj3 = { value, done: true };
                                                              return obj3;
                                                            } else {
                                                              const useGameOrganizationInviteFetch = tmp3(c2[13]).useGameOrganizationInviteFetch;
                                                              const items = [code];
                                                              c1 = 1;
                                                              c2 = 1;
                                                              const obj4 = { value: useGameOrganizationInviteFetch.fetchMany(items), done: false };
                                                              return obj4;
                                                            }
                                                          } else if (arg0 === 1) {
                                                            c2 = 3;
                                                            throw value;
                                                          } else if (arg0 === 2) {
                                                            c2 = 3;
                                                            const obj = { value, done: true };
                                                            return obj;
                                                          } else {
                                                            const promise = c1(c2[14])(closure_128_0);
                                                            promise.catch(closure_1_9);
                                                            c2 = 3;
                                                            return { value: "IconComponent", done: "IconComponent" };
                                                          }
                                                        } catch (tmp13) {
                                                          c2 = 3;
                                                          throw tmp13;
                                                        }
                                                      }
                                                    }));
                                                  }
                                                } else {
                                                  if (content(tmp2[8]).CodedLinkType.SOCIAL_LAYER_STOREFRONT !== type) {
                                                    if (content(tmp2[8]).CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP !== type) {
                                                      if (content(tmp2[8]).CodedLinkType.APP_DIRECTORY_PROFILE === type) {
                                                        let tmp5 = closure_2_1(tmp2[16])(code);
                                                      } else {
                                                        const tmp3 = globalThis;
                                                        const _Error = Error;
                                                        const _HermesInternal = HermesInternal;
                                                        throw Error("Unknown coded link type: " + type);
                                                      }
                                                    }
                                                  }
                                                  closure_2_1(tmp2[15])(type, code);
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        });
      }
    });
  }
}
const NOOP = Constants.NOOP;
let set = new Set();
class MessageCodedLinkManager extends AutomaticLifecycleManager {
  constructor() {
    const obj = new MessageCodedLinkManager(tmp3, tmp2, tmp);
    map = new Map();
    obj.inviteSubscriptions = map;
    obj.channelInvites = new Map();
    new Map();
    obj.channelMemberships = new Map();
    new Map();
    obj.channelCacheLoads = new Map();
    new Map();
    const weakMap = new WeakMap();
    obj.messageInvites = weakMap;
    obj.updateMessageInvites = function updateMessageInvites(message) {
      let channel_id;
      let id;
      ({ channel_id, id } = message);
      if (null != channel_id) {
        if (null != id) {
          const channelInvites = obj.channelInvites;
          if (channelInvites.has(channel_id)) {
            let messageInvites;
            const messages = MessageStore.getMessages(channel_id);
            const value = messages.get(id);
            const setMessageInvites = obj.setMessageInvites;
            if (null == value) {
              messageInvites = set;
            } else {
              messageInvites = obj.getMessageInvites(value);
            }
            setMessageInvites(channel_id, id, messageInvites);
          }
        }
      }
    };
    obj.refreshInviteSubscriptions = function refreshInviteSubscriptions() {
      let first;
      let obj2;
      const channelId = SelectedChannelStore.getChannelId();
      let currentSidebarChannelId = null;
      if (null != channelId) {
        currentSidebarChannelId = ChannelSectionStore.getCurrentSidebarChannelId(channelId);
      }
      const items = [channelId, currentSidebarChannelId];
      const set1 = new Set(items);
      const tmp4 = set1;
      const tmp5 = obj.channelInvites[Symbol.iterator]();
      while (tmp5 !== undefined) {
        [first, obj2] = tmp6;
        let tmp10 = first;
        if (!set1.has(first)) {
          let keys = obj2.keys();
          for (const item10042 of keys) {
            let setMessageInvitesResult = obj.setMessageInvites(tmp10, item10042, set);
            continue;
          }
          let channelInvites = obj.channelInvites;
          let deleteResult = channelInvites.delete(tmp10);
          let channelCacheLoads = obj.channelCacheLoads;
          let deleteResult1 = channelCacheLoads.delete(tmp10);
          let channelMemberships = obj.channelMemberships;
          let deleteResult2 = channelMemberships.delete(tmp10);
        }
        continue;
      }
      for (const item10067 of tmp4) {
        let tmp26 = item10067;
        if (null != item10067) {
          let obj4 = obj;
          let channelInvites3 = obj.channelInvites;
          if (channelInvites3.has(tmp26)) {
            let channelCacheLoads2 = obj4.channelCacheLoads;
            let obj3 = MessageStore;
            let value = channelCacheLoads2.get(tmp26);
            if (value !== MessageStore.getMessages(tmp26).cacheLoadSequenceId) {
              let result = obj4.rebuildChannelInvites(tmp26);
            } else {
              let channelMemberships2 = obj4.channelMemberships;
              let value2 = channelMemberships2.get(tmp26);
              if (value2 !== obj3.getMessages(tmp26).membershipVersion) {
                let channelMemberships3 = obj4.channelMemberships;
                let result1 = channelMemberships3.set(tmp26, obj3.getMessages(tmp26).membershipVersion);
                let pruneChannelInvitesResult = obj4.pruneChannelInvites(tmp26);
              }
            }
          } else {
            let channelInvites2 = obj4.channelInvites;
            let _Map = Map;
            let self = this;
            let self2 = this;
            set = channelInvites2.set;
            map = new Map();
            let result2 = set(tmp26, map);
            let result3 = obj4.rebuildChannelInvites(tmp26);
          }
        }
        continue;
      }
    };
    setupLoadFromMessageManagerHandlersDefault(obj, resolveMessageCodedLinks);
    let result = obj.setupInviteSubscriptions();
    return obj;
  }
  getMessageInvites(value) {
    let codedLinks;
    let messageSnapshots;
    ({ codedLinks, messageSnapshots } = value);
    if (0 === codedLinks.length) {
      if (0 === messageSnapshots.length) {
        return set;
      }
    }
    const messageInvites = this.messageInvites;
    value = messageInvites.get(value);
    if (null != value) {
      return value;
    } else {
      function collect(codedLinks) {
        const iter = codedLinks[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp2 = nextResult;
          if (nextResult.type === CodedLink.CodedLinkType.INVITE) {
            let obj = set;
            if (set == null) {
              let _Set = Set;
              let self = this;
              let self2 = this;
              set = new Set();
              obj = set;
            }
            let addResult = obj.add(tmp2.code);
          }
          continue;
        }
      }
      collect(codedLinks);
      let tmp3 = messageSnapshots;
      let tmp4 = messageSnapshots;
      for (const item10017 of messageSnapshots) {
        let collectResult1 = collect(item10017.message.codedLinks);
        continue;
      }
      let tmp6 = set;
      if (set == null) {
        tmp6 = set;
      }
      const messageInvites2 = this.messageInvites;
      const result = messageInvites2.set(value, tmp6);
      return tmp6;
    }
  }
  setMessageInvites(channel_id, id, messageInvites) {
    let obj5;
    const self = this;
    const channelInvites = this.channelInvites;
    const value = channelInvites.get(channel_id);
    if (null != value) {
      let value4 = value.get(id);
      if (value4 == null) {
        value4 = set;
      }
      if (value4 !== messageInvites) {
        const iter2 = value4[Symbol.iterator]();
        const nextResult = iter2.next();
        while (iter2 !== undefined) {
          let tmp5 = nextResult;
          if (!messageInvites.has(nextResult)) {
            let inviteSubscriptions = self.inviteSubscriptions;
            let value5 = inviteSubscriptions.get(tmp5);
            let obj3 = value5;
            value5.count = value5.count - 1;
            if (0 === value5.count) {
              let unsubscribeResult = obj3.unsubscribe();
              let inviteSubscriptions2 = self.inviteSubscriptions;
              let deleteResult = inviteSubscriptions2.delete(tmp5);
            }
          }
          continue;
        }
        const iter = messageInvites[Symbol.iterator]();
        const nextResult1 = iter.next();
        while (iter !== undefined) {
          let tmp16 = nextResult1;
          if (!value4.has(nextResult1)) {
            let inviteSubscriptions3 = self.inviteSubscriptions;
            let value6 = inviteSubscriptions3.get(tmp16);
            let tmp19 = value6;
            if (null != value6) {
              tmp19.count = tmp19.count + 1;
            } else {
              let inviteSubscriptions4 = self.inviteSubscriptions;
              let obj = { count: 1, unsubscribe: obj5.watchMessageInvite(tmp16) };
              set = inviteSubscriptions4.set;
              obj5 = resolveMessageInvite;
              let result = set(tmp16, obj);
            }
          }
          continue;
        }
        if (0 === messageInvites.size) {
          value.delete(id);
        } else {
          const result1 = value.set(id, messageInvites);
        }
      }
    }
  }
  rebuildChannelInvites(channelId) {
    const self = this;
    let closure_0 = channelId;
    const channelInvites = this.channelInvites;
    if (channelInvites.has(channelId)) {
      const messages = MessageStore.getMessages(channelId);
      const channelCacheLoads = self.channelCacheLoads;
      const result = channelCacheLoads.set(channelId, messages.cacheLoadSequenceId);
      const channelMemberships = self.channelMemberships;
      const result1 = channelMemberships.set(channelId, messages.membershipVersion);
      self.pruneChannelInvites(channelId);
      const item = messages.forEach((id) => self.setMessageInvites(closure_0, id.id, self.getMessageInvites(id)));
    }
  }
  pruneChannelInvites(channelId) {
    const self = this;
    const channelInvites = this.channelInvites;
    const value = channelInvites.get(channelId);
    if (null != value) {
      if (0 !== value.size) {
        const messages = MessageStore.getMessages(channelId);
        const keys = value.keys();
        const iter = keys[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp7 = nextResult;
          if (!messages.has(nextResult, false)) {
            let setMessageInvitesResult = self.setMessageInvites(channelId, tmp7, set);
          }
          continue;
        }
      }
    }
  }
  setupInviteSubscriptions() {
    const f122055 = (arg0) => {
      if (typeof updateMessageInvites === "function") {
        updateMessageInvites(arg0);
      } else if (updateMessageInvites != null) {
        updateMessageInvites.callback(arg0);
      }
      f122063(arg0);
    };
    const self = this;
    const MESSAGE_CREATE = this.actions.MESSAGE_CREATE;
    const f122060 = (message) => MESSAGE_CREATE.updateMessageInvites(message.message);
    const obj = { autoSubscribe: false, callback: f122055 };
    this.actions.MESSAGE_CREATE = obj;
    const MESSAGE_UPDATE = this.actions.MESSAGE_UPDATE;
    const f122061 = (message) => MESSAGE_UPDATE.updateMessageInvites(message.message);
    this.actions.MESSAGE_UPDATE = f122055;
    const LOAD_MESSAGES_SUCCESS = this.actions.LOAD_MESSAGES_SUCCESS;
    const f122062 = (messages) => {
      messages = messages.messages;
      return messages.forEach(LOAD_MESSAGES_SUCCESS.updateMessageInvites);
    };
    this.actions.LOAD_MESSAGES_SUCCESS = f122055;
    let closure_0 = this.actions.LOAD_MESSAGES_AROUND_SUCCESS;
    const f122063 = (messages) => {
      messages = messages.messages;
      return messages.forEach(updateMessageInvites.updateMessageInvites);
    };
    this.actions.LOAD_MESSAGES_AROUND_SUCCESS = f122055;
    this.actions.LOCAL_MESSAGES_LOADED = {
      autoSubscribe: false,
      callback(messages) {
        messages = messages.messages;
        return messages.forEach(self.updateMessageInvites);
      }
    };
    this.actions.CACHE_LOADED = {
      autoSubscribe: false,
      callback() {
        const channelInvites = self.channelInvites;
        const keys = channelInvites.keys();
        for (const item10008 of keys) {
          let result = self.rebuildChannelInvites(item10008);
          continue;
        }
      }
    };
    this.actions.LOAD_MESSAGES_SUCCESS_CACHED = {
      autoSubscribe: false,
      callback(channelId) {
        return self.rebuildChannelInvites(channelId.channelId);
      }
    };
    this.actions.BACKGROUND_SYNC_CHANNEL_MESSAGES = {
      autoSubscribe: false,
      callback(changesByChannelId) {
        const channelInvites = self.channelInvites;
        changesByChannelId = changesByChannelId.changesByChannelId;
        const keys = channelInvites.keys();
        const iter = keys[Symbol.iterator]();
        while (iter !== undefined) {
          let tmp2 = changesByChannelId[iter.next()];
          let tmp3 = tmp2;
          if (tmp2 != null) {
            let new_messages = tmp2.new_messages;
            if (new_messages != null) {
              let item = new_messages.forEach(self.updateMessageInvites);
            }
          }
          if (tmp3 != null) {
            let modified_messages = tmp3.modified_messages;
            if (modified_messages != null) {
              let item1 = modified_messages.forEach(self.updateMessageInvites);
            }
          }
          continue;
        }
      }
    };
    const stores = this.stores;
    let result = stores.set(MessageStore, this.refreshInviteSubscriptions);
    const stores2 = this.stores;
    const result1 = stores2.set(SelectedChannelStore, this.refreshInviteSubscriptions);
    const stores3 = this.stores;
    const result2 = stores3.set(ChannelSectionStore, this.refreshInviteSubscriptions);
  }
}
function _terminate() {
  const self = this;
  const inviteSubscriptions = this.inviteSubscriptions;
  const values = inviteSubscriptions.values();
  for (const item10008 of values) {
    let unsubscribeResult = item10008.unsubscribe();
    continue;
  }
  const inviteSubscriptions2 = self.inviteSubscriptions;
  inviteSubscriptions2.clear();
  const channelInvites = self.channelInvites;
  channelInvites.clear();
  const channelCacheLoads = self.channelCacheLoads;
  channelCacheLoads.clear();
  const channelMemberships = self.channelMemberships;
  channelMemberships.clear();
  const weakMap = new WeakMap();
  self.messageInvites = weakMap;
}
MessageCodedLinkManager.prototype["_terminate"] = _terminate;
const _terminate1 = new _terminate();
let map = new Map();
_terminate1.inviteSubscriptions = map;
const map1 = new Map();
_terminate1.channelInvites = map1;
const map2 = new Map();
_terminate1.channelMemberships = map2;
const map3 = new Map();
_terminate1.channelCacheLoads = map3;
let weakMap = new WeakMap();
_terminate1.messageInvites = weakMap;
_terminate1.updateMessageInvites = function updateMessageInvites(message) {
  let channel_id;
  let id;
  ({ channel_id, id } = message);
  if (null != channel_id) {
    if (null != id) {
      const channelInvites = obj.channelInvites;
      if (channelInvites.has(channel_id)) {
        let messageInvites;
        const messages = MessageStore.getMessages(channel_id);
        const value = messages.get(id);
        const setMessageInvites = obj.setMessageInvites;
        if (null == value) {
          messageInvites = set;
        } else {
          messageInvites = obj.getMessageInvites(value);
        }
        setMessageInvites(channel_id, id, messageInvites);
      }
    }
  }
};
_terminate1.refreshInviteSubscriptions = function refreshInviteSubscriptions() {
  let first;
  let obj2;
  const channelId = SelectedChannelStore.getChannelId();
  let currentSidebarChannelId = null;
  if (null != channelId) {
    currentSidebarChannelId = ChannelSectionStore.getCurrentSidebarChannelId(channelId);
  }
  const items = [channelId, currentSidebarChannelId];
  const set1 = new Set(items);
  const tmp4 = set1;
  const tmp5 = obj.channelInvites[Symbol.iterator]();
  while (tmp5 !== undefined) {
    [first, obj2] = tmp6;
    let tmp10 = first;
    if (!set1.has(first)) {
      let keys = obj2.keys();
      for (const item10042 of keys) {
        let setMessageInvitesResult = obj.setMessageInvites(tmp10, item10042, set);
        continue;
      }
      let channelInvites = obj.channelInvites;
      let deleteResult = channelInvites.delete(tmp10);
      let channelCacheLoads = obj.channelCacheLoads;
      let deleteResult1 = channelCacheLoads.delete(tmp10);
      let channelMemberships = obj.channelMemberships;
      let deleteResult2 = channelMemberships.delete(tmp10);
    }
    continue;
  }
  for (const item10067 of tmp4) {
    let tmp26 = item10067;
    if (null != item10067) {
      let obj4 = obj;
      let channelInvites3 = obj.channelInvites;
      if (channelInvites3.has(tmp26)) {
        let channelCacheLoads2 = obj4.channelCacheLoads;
        let obj3 = MessageStore;
        let value = channelCacheLoads2.get(tmp26);
        if (value !== MessageStore.getMessages(tmp26).cacheLoadSequenceId) {
          let result = obj4.rebuildChannelInvites(tmp26);
        } else {
          let channelMemberships2 = obj4.channelMemberships;
          let value2 = channelMemberships2.get(tmp26);
          if (value2 !== obj3.getMessages(tmp26).membershipVersion) {
            let channelMemberships3 = obj4.channelMemberships;
            let result1 = channelMemberships3.set(tmp26, obj3.getMessages(tmp26).membershipVersion);
            let pruneChannelInvitesResult = obj4.pruneChannelInvites(tmp26);
          }
        }
      } else {
        let channelInvites2 = obj4.channelInvites;
        let _Map = Map;
        let self = this;
        let self2 = this;
        set = channelInvites2.set;
        map = new Map();
        let result2 = set(tmp26, map);
        let result3 = obj4.rebuildChannelInvites(tmp26);
      }
    }
    continue;
  }
};
let tmp9 = setupLoadFromMessageManagerHandlersDefault(_terminate1, resolveMessageCodedLinks);
let result = _terminate1.setupInviteSubscriptions();
let result1 = size.fileFinishedImporting("modules/coded_links/MessageCodedLinkManager.tsx");

export default _terminate1;
export { MessageCodedLinkManager };
