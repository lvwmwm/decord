// Module ID: 8162
// Function ID: 8163
// Name: getOnClick
// Dependencies: [32, 5, 2174, 6037, 7924, 502, 5311, 5262, 6025, 6334, 5302, 5768, 6263, 1071, 1073, 7925, 572, 6026, 8163, 9355, 2128, 6801, 7903, 9480, 15697, 6024, 6028, 6047, 6110, 1259, 13639, 11226, 15510, 11220, 13642, 15698, 6048, 10754, 9924, 1384, 9929, 6277, 5791, 15699, 6049, 6153, 8522, 5786, 5971, 8878, 12836, 2]
// Exports: default

// Module 8162 (getOnClick)
import DispatcherDefault from "Dispatcher" /* 572 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import URLUtilsDefault from "URLUtils" /* 1384 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5786 */;
import CodedLink from "CodedLink" /* 6028 */;
import _slicedToArray2 from "_slicedToArray" /* 6047 */;
import storefrontCodedLink from "storefrontCodedLink" /* 6048 */;
import conjureProjectLink from "conjureProjectLink" /* 6049 */;
import openURLDefault from "openURL" /* 6110 */;
import safeTransitionTo from "safeTransitionTo" /* 7903 */;
import SocialLayerStorefrontConstants from "SocialLayerStorefrontConstants" /* 7925 */;
import InstantInviteActionCreatorsDefault from "InstantInviteActionCreators" /* 8163 */;
import QuestUtils from "QuestUtils" /* 9929 */;
import GamesActionCreatorsDefault from "GamesActionCreators" /* 11220 */;
import SuspiciousDownloadModalActionCreatorsDefault from "SuspiciousDownloadModalActionCreators" /* 12836 */;
import activityBookmarkUtils from "activityBookmarkUtils" /* 13642 */;
import openConjureProjectLinkSheet from "openConjureProjectLinkSheet" /* 15699 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 6037 */;
import SocialLayerStorefrontStore from "SocialLayerStorefrontStore" /* 7924 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import InviteStore from "InviteStore" /* 6025 */;
import MessageStore from "MessageStore" /* 6334 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import SortedGuildStore from "SortedGuildStore" /* 6263 */;
import Constants from "Constants" /* 1071 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_4, closure_5, customId, invite, openCollectiblesShopMobile, roles;

let AbortCodes;
let AppContext;
let JoinGuildSources;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let map1;
let tmp;
let tmp11;
const QuestContent = tmp11(6277);
const SocialLayerStorefrontNativeActionCreators = tmp(10754);
function openInviteModal() {
  return obj(...arguments);
}
let obj = function _openInviteModal() {
  obj = _asyncToGenerator(async (arg0, code, invite_instance_id) => {
    let c3 = 0;
    let c2 = 0;
    return (async (arg0, value, arg2) => {
      let obj2;
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c2 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              return { value, done: true };
            } else {
              c3 = 1;
              c2 = 1;
              const obj5 = { type: "DISPLAYED_INVITE_SHOW", code, username: "t", deeplinkAttemptId: "backgroundColor", invite_instance_id };
              const obj6 = { value: obj2.dispatch(obj5), done: false };
              obj2 = DispatcherDefault;
              return obj6;
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            return { value, done: true };
          } else {
            c2 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp8) {
          c2 = 3;
          throw tmp8;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _handleInviteCodedLink() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let closure_2;
    let closure_3;
    let code = arg0;
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    return (async function(arg0, value) {
      let obj4;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let invite2;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_5 = tmp;
              closure_4 = tmp2;
              code = undefined;
              let flattenedGuildIds;
              let id;
              let hasItem;
              let closure_6;
              let id2;
              roles = undefined;
              let _Set1;
              code = code.code;
              const obj12 = require("InviteCodeUtils");
              const inviteInstanceId = obj12.getInviteInstanceId(code, closure_1);
              invite2 = invite.getInvite(code);
              const tmp15 = null != invite2 && invite2.state !== constants.ERROR && invite2.state !== constants.RESOLVING;
              if (tmp15) {
                if (null != invite2) {
                  if (invite2.state !== closure_133_14.EXPIRED) {
                    if (invite2.state !== closure_133_14.BANNED) {
                      if (invite2.state !== closure_133_14.ERROR) {
                        flattenedGuildIds = closure_133_12.getFlattenedGuildIds();
                        id = undefined;
                        if (invite2 != null) {
                          const guild = invite2.guild;
                          if (guild != null) {
                            id = guild.id;
                          }
                        }
                        hasItem = null != id && flattenedGuildIds.includes(id);
                        closure_6 = false;
                        const tmp48 = hasItem;
                        if (tmp48) {
                          if (null != invite2.roles) {
                            if (invite2.roles.length > 0) {
                              id2 = closure_133_6.getId();
                              roles = closure_133_7.getMember(id, id2);
                              let roles1;
                              const _Set = Set;
                              if (roles != null) {
                                roles1 = roles.roles;
                              }
                              flattenedGuildIds = roles1;
                              if (roles1 == null) {
                                flattenedGuildIds = [];
                              }
                              const self = this;
                              const self2 = this;
                              _Set1 = new _Set(flattenedGuildIds);
                              roles = invite2.roles;
                              closure_6 = roles.some((id) => !set.has(id.id));
                            }
                          }
                        }
                        const tmp57 = hasItem;
                        if (tmp57) {
                          const tmp58 = closure_6;
                          if (!tmp58) {
                            const obj8 = closure_133_1(closure_133_2[18]);
                            obj8.transitionToInvite(invite2, { forceTransition: true });
                          }
                        }
                        c6 = 3;
                        c7 = 1;
                        const obj5 = { value: closure_133_19(invite2, code, inviteInstanceId), done: false };
                        return obj5;
                      }
                    }
                  }
                  c6 = 2;
                  c7 = 1;
                  const obj6 = { value: closure_133_19(invite2, code, inviteInstanceId), done: false };
                  return obj6;
                }
              } else {
                c6 = 1;
                c7 = 1;
                const obj7 = { inviteInstanceId };
                const obj9 = { value: obj4.resolveInvite(code, "Markdown Link", obj7), done: false };
                obj4 = InstantInviteActionCreatorsDefault;
                return obj9;
              }
            }
          } else if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              invite = value.invite;
              invite2 = invite;
              if (invite == null) {
                invite2 = closure_133_9.getInvite(code);
              }
            }
          } else if (2 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            return { value, done: true };
          }
          c7 = 3;
          return { value: "JSON", done: null };
        } catch (tmp69) {
          c7 = 3;
          throw tmp69;
        }
      }
    })();
  });
  return obj(...arguments);
};
({ AbortCodes, AnalyticEvents: map1, AppContext, InviteStates: closure_14, JoinGuildSources, Routes: closure_15 } = Constants);
({ CollectibleShopTab: closure_16, CollectiblesMobileShopScreen: closure_17 } = CollectiblesShopConstants);
const isGameShopPath = SocialLayerStorefrontConstants.isGameShopPath;
obj = { skipExtensionCheck: "t", analyticsLocations: [] };
let result = size.fileFinishedImporting("lib/getOnClick.tsx");

export default function getOnClick(url) {
  let _undefined;
  let analyticsLocations;
  let channelId;
  let fn;
  let hash;
  let host;
  let hostname;
  let pathname;
  let paths;
  let search;
  _require = url;
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = obj;
  }
  ({ analyticsLocations: importDefault, messageId: dependencyMap, channelId } = tmp);
  pathname = undefined;
  let obj2;
  let tmp2 = _require;
  let tmp3 = dependencyMap;
  const skipExtensionCheck = tmp.skipExtensionCheck;
  obj = require("findCodedLinks");
  const findCodedLinkResult = obj.findCodedLink(url);
  let c3 = findCodedLinkResult;
  if (null != findCodedLinkResult) {
    return (preventDefault) => {
      function handleInviteCodedLink() {
        return closure_1_21(...arguments);
      }
      if (preventDefault != null) {
        preventDefault.preventDefault();
      }
      handleInviteCodedLink(c3, dependencyMap);
      return true;
    };
  }
  if (null != findCodedLinkResult) {
    return (preventDefault) => {
      let applicationId;
      let skuId;
      if (preventDefault != null) {
        preventDefault.preventDefault();
      }
      const code = _undefined.code;
      const tmp2 = _undefined;
      if (_undefined.type !== CodedLink.CodedLinkType.APP_DIRECTORY_PROFILE) {
        let result;
        if (tmp2.type !== CodedLink.CodedLinkType.APP_DIRECTORY_STOREFRONT) {
          const tmp3Result = _slicedToArray2;
          result = tmp3Result.parseStorefrontSkuCodedLink(code);
          if (result == null) {
            result = { applicationId: "fileFinishedImporting", skuId: "AnalyticEvents" };
          }
        }
        ({ applicationId, skuId } = result);
        const guildId = SelectedGuildStore.getGuildId();
        if (null != applicationId) {
          obj = { application_id: applicationId, device_platform: "mobile_native", guild_id: guildId, channel_id: SelectedChannelStore.getChannelId() };
          const track = AnalyticsUtilsDefault.track;
          const APP_DIRECTORY_PROFILE_EMBED_URL_CLICKED = map1.APP_DIRECTORY_PROFILE_EMBED_URL_CLICKED;
          AnalyticsUtilsDefault;
          track(APP_DIRECTORY_PROFILE_EMBED_URL_CLICKED, obj);
        }
        openURLDefault(url);
        return true;
      }
      result = { applicationId: code, skuId: "DARK" };
    };
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(6028).CodedLinkType.ACTIVITY_BOOKMARK) {
      return (preventDefault) => {
        let c3;
        let canLaunchInChannel;
        let isCurrentlyInInstance;
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        const code = _undefined.code;
        url = _undefined.url;
        const application = obj2.getApplication(code);
        const uRL = new URL(url);
        const searchParams = uRL.searchParams;
        const value = searchParams.get("referrer_id");
        const referrerId = value;
        obj = url(dependencyMap[30]);
        const playInContext = obj.getPlayInContext(code);
        ({ currentChannelId: c3, isCurrentlyInInstance, canLaunchInChannel } = playInContext);
        if (!isCurrentlyInInstance) {
          let tmp8 = !canLaunchInChannel;
          if (tmp8) {
            let bot;
            if (application != null) {
              bot = application.bot;
            }
            tmp8 = null == bot;
          }
          if (tmp8) {
            const tmp5Result = url(dependencyMap[31]);
            tmp8 = !tmp5Result.canOpenFrame(application);
          }
          isCurrentlyInInstance = tmp8;
        }
        let flag = !isCurrentlyInInstance;
        if (flag) {
          const searchParams2 = uRL.searchParams;
          const getCustomActivityLinkParams = url(dependencyMap[32]).getCustomActivityLinkParams;
          const searchParams3 = uRL.searchParams;
          url(dependencyMap[32]);
          const value2 = searchParams2.get("link_id");
          const customActivityLinkParams = getCustomActivityLinkParams(code, value2, searchParams3.get("custom_id"));
          const nextPromise = customActivityLinkParams.then((customId) => {
            let tmp3;
            customId = customId.customId;
            obj = { applicationId: code, channelId: tmp3, fromLink: true, linkChannelId: obj2.getLinkChannelId(uRL), customId, referrerId, analyticsLocations: importDefault };
            tmp3 = null;
            const launch = GamesActionCreatorsDefault.launch;
            GamesActionCreatorsDefault;
            if (canLaunchInChannel) {
              tmp3 = _undefined;
            }
            obj2 = activityBookmarkUtils;
            return launch(obj);
          });
          nextPromise.catch(() => {

          });
          flag = true;
        }
        return flag;
      };
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(6028).CodedLinkType.GUILD_PRODUCT) {
      return (preventDefault) => {
        let closure_129_0;
        let closure_129_1;
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        [closure_129_0, closure_129_1] = _undefined.code.split("-");
        _slicedToArray(_undefined.code.split("-"), 2);
        const promise = asyncRequire(15698, dependencyMap.paths);
        promise.then((openGuildProductLink) => {
          openGuildProductLink.openGuildProductLink(closure_1_0, closure_1_1);
        });
        return true;
      };
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(6028).CodedLinkType.SOCIAL_LAYER_STOREFRONT) {
      return (preventDefault) => {
        obj = storefrontCodedLink;
        const result = obj.parseStorefrontCodedLink(_undefined.code);
        if (null == result) {
          return false;
        } else {
          const scopeId = result.scopeId;
          if (result.skuIds.length > 1) {
            return false;
          } else {
            if (preventDefault != null) {
              preventDefault.preventDefault();
            }
            obj2 = { skuId: _slicedToArray(result.skuIds, 1)[0], analyticsLocations: importDefault };
            const result1 = SocialLayerStorefrontNativeActionCreators.openSocialLayerStorefrontProductDetailsModal(obj2);
            return true;
          }
        }
      };
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(6028).CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP) {
      return (preventDefault) => {
        obj = storefrontCodedLink;
        const result = obj.parseStorefrontCodedLink(_undefined.code);
        if (null == result) {
          return false;
        } else {
          const scopeId = result.scopeId;
          if (result.skuIds.length > 1) {
            return false;
          } else {
            if (preventDefault != null) {
              preventDefault.preventDefault();
            }
            obj2 = { skuId: _slicedToArray(result.skuIds, 1)[0], analyticsLocations: importDefault };
            const result1 = SocialLayerStorefrontNativeActionCreators.openSocialLayerStorefrontProductDetailsModal(obj2);
            return true;
          }
        }
      };
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(6028).CodedLinkType.QUESTS_EMBED) {
      const tmp2Result = tmp2(9924);
      if (tmp2Result.getIsEligibleForQuests()) {
        return function(preventDefault) {
          if (preventDefault != null) {
            preventDefault.preventDefault();
          }
          obj = URLUtilsDefault;
          let toURLSafeResult = obj.toURLSafe(_undefined.url);
          const tmp3 = _undefined;
          if (toURLSafeResult == null) {
            toURLSafeResult = {};
          }
          const search = toURLSafeResult.search;
          let tmp4;
          let tmp5;
          if (null != search) {
            const _URLSearchParams = URLSearchParams;
            const self = this;
            const self2 = this;
            const uRLSearchParams = new URLSearchParams(search);
            const value = uRLSearchParams.get("sort");
            const value2 = uRLSearchParams.get("filter");
            tmp4 = value2;
            tmp5 = value;
          }
          obj2 = { scrollToQuestId: tmp3.code, sort: tmp5, filter: tmp4, fromContent: QuestContent.QuestContent.QUEST_SHARE_LINK };
          const openQuestHome = QuestUtils.openQuestHome;
          if (tmp5 == null) {
            tmp5 = null;
          }
          if (tmp4 == null) {
            tmp4 = null;
          }
          openQuestHome(obj2);
          return true;
        };
      }
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(6028).CodedLinkType.CONJURE_PROJECT) {
      let tmp5 = globalThis;
      const _Object = Object;
      let str = "getOnClick";
      const tmp2Result4 = tmp2(5791);
      if (tmp2Result4.hasConjureGuild(Object.values(GuildStore.getGuilds()), "getOnClick")) {
        return (preventDefault) => {
          if (preventDefault != null) {
            preventDefault.preventDefault();
          }
          const code = _undefined.code;
          const _default = openConjureProjectLinkSheet.default;
          obj = conjureProjectLink;
          _default(code, obj.conjureProjectLinkTicket(_undefined.url));
          return true;
        };
      }
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(6028).CodedLinkType.COLLECTIBLES_SHOP) {
      return (preventDefault) => {
        let code;
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        obj = url(dependencyMap[45]);
        const enabled = obj.isVirtualCurrencyEnabled().enabled;
        const promise = url(dependencyMap[20])(dependencyMap[46], dependencyMap.paths);
        promise.then((openCollectiblesShopMobile) => {
          let tmp10;
          openCollectiblesShopMobile = openCollectiblesShopMobile.openCollectiblesShopMobile;
          const str = code.code;
          const tmp3 = _slicedToArray(str.split("-"), 2)[1];
          const tmp5 = enabled;
          if (tmp5) {
            let ORBS;
            if (tmp2 === constants.ORBS) {
              ORBS = constants2.ORBS;
            }
            obj = { analyticsSource: importDefault[importDefault.length - 1], analyticsLocations: importDefault, screen: ORBS, initialProductSkuId: tmp10 };
            tmp10 = undefined;
            if ("" !== tmp3) {
              tmp10 = tmp3;
            }
            const result = openCollectiblesShopMobile(obj);
          }
          ORBS = tmp4 ? tmp7.SHOP_ALL : tmp7.FEATURED_PAGE;
        });
        return true;
      };
    }
  }
  const tmp7 = importDefault;
  const obj4 = URLUtilsDefault;
  let toURLSafeResult = obj4.toURLSafe(url);
  if (toURLSafeResult == null) {
    toURLSafeResult = {};
  }
  ({ host, hostname, pathname } = toURLSafeResult);
  ({ search, hash } = toURLSafeResult);
  let tmp9 = hostname;
  const isDiscordHostname = URLUtilsDefault.isDiscordHostname;
  URLUtilsDefault;
  if (hostname == null) {
    tmp9 = null;
  }
  let isDiscordHostnameResult = isDiscordHostname(tmp9);
  if (!isDiscordHostnameResult) {
    const isDiscordLocalhost = URLUtilsDefault.isDiscordLocalhost;
    URLUtilsDefault;
    if (host == null) {
      host = null;
    }
    if (hostname == null) {
      hostname = null;
    }
    isDiscordHostnameResult = isDiscordLocalhost(host, hostname);
  }
  if (isDiscordHostnameResult) {
    if (null != pathname) {
      if (isGameShopPath(pathname)) {
        return (preventDefault) => {
          if (preventDefault != null) {
            preventDefault.preventDefault();
          }
          const result = url(dependencyMap[37]).openSocialLayerStorefrontUnsupportedOnMobileAlert();
          return true;
        };
      }
    }
  }
  if (null != pathname) {
    if (isDiscordHostnameResult) {
      const tmp7Result4 = URLUtilsDefault;
      if (tmp7Result4.isAppRoute(pathname)) {
        obj2 = { navigationReplace: false, openChannel: true };
        if (null != search) {
          obj2.search = search;
        }
        if (null != hash) {
          obj2.hash = hash;
        }
        return (preventDefault) => {
          if (preventDefault != null) {
            preventDefault.preventDefault();
          }
          obj = safeTransitionTo;
          const result = obj.safeTransitionToForDirectNavigation(pathname, obj2);
          return true;
        };
      }
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(6028).CodedLinkType.APP_OAUTH2_LINK) {
      fn = (preventDefault) => {
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        obj = AppAnalyticsUtilsDefault;
        obj2 = { application_id: _undefined.code };
        obj.trackWithMetadata(map1.APP_OAUTH2_LINK_EMBED_URL_CLICKED, obj2);
        openURLDefault(url);
        return true;
      };
    }
    return fn;
  }
  const tmp2Result5 = tmp2(5971);
  let result = tmp2Result5.tryParseEventDetailsPath(pathname);
  closure_15.FEATURE("authorized-apps");
  if (!skipExtensionCheck) {
    const tmp2Result6 = tmp2(8878);
    if (null != tmp2Result6.isSuspiciousDownload(url)) {
      fn = (preventDefault) => {
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        obj = SuspiciousDownloadModalActionCreatorsDefault;
        obj.show(url);
        return true;
      };
    }
  }
};
