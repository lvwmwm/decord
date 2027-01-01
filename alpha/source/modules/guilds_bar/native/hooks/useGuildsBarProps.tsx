// Module ID: 19213
// Function ID: 19214
// Name: useGuildsBarProps
// Dependencies: [19, 2174, 5552, 7995, 5981, 5331, 5575, 5576, 5250, 16349, 6265, 5311, 5262, 16357, 5768, 6263, 19206, 19203, 21, 19214, 19228, 19229, 19232, 19235, 19237, 19261, 19264, 19266, 19267, 19268, 19270, 19271, 19272, 19273, 19274, 19276, 19277, 5917, 575, 1637, 12343, 12337, 9186, 18071, 5791, 504, 9927, 7990, 13328, 16616, 11048, 19279, 19280, 5909, 1503, 19282, 7609, 2]
// Exports: default

// Module 19213 (useGuildsBarProps)
import SortedGuildStore2 from "SortedGuildStore" /* 6263 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7990 */;
import MessageRequestUtils from "MessageRequestUtils" /* 16616 */;
import GuildsBarFooterWrapperDefault from "GuildsBarFooterWrapper" /* 19270 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7995 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5981 */;
import LurkingStore from "LurkingStore" /* 5331 */;
import MessageRequestStore from "MessageRequestStore" /* 5575 */;
import SpamMessageRequestStore from "SpamMessageRequestStore" /* 5576 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GeoRestrictedGuildStore from "GeoRestrictedGuildStore" /* 16349 */;
import GuildAvailabilityStore from "GuildAvailabilityStore" /* 6265 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import PrivateChannelReadStateStore from "PrivateChannelReadStateStore" /* 16357 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import GuildsBarDnDStore from "GuildsBarDnDStore" /* 19206 */;
import GuildsBarConstants from "GuildsBarConstants" /* 19203 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const SortedGuildStore = SortedGuildStore2;
let _require, importDefault;

let closure_21;
let closure_22;
let closure_23;
let closure_24;
let closure_25;
let tmp2;
const conjurePinnedAppUnread = tmp2(11048);
function findGuildSectionIndex(arg0) {
  const fastListGuildFolders = SortedGuildStore.getFastListGuildFolders();
  let num = -1;
  let num2 = 0;
  let flag = false;
  for (const item10016 of fastListGuildFolders) {
    let element = item10016;
    num = num + 1;
    num2 = 0;
    let tmp4 = GuildsNodeType;
    if (item10016.type === GuildsNodeType.GUILD) {
      if (element.id === arg0) {
        flag = true;
        obj.return();
        break;
      }
      let tmp22 = null;
      if (flag) {
        let obj3 = { section: num + constants.GUILDS, item: num2 };
        tmp22 = obj3;
      }
      return tmp22;
    }
    if (element.type === tmp4.FOLDER) {
      let children = element.children;
      for (const item10035 of children) {
        if (item10035.type === GuildsNodeType.GUILD) {
          if (tmp11.id === arg0) {
            if (!element.expanded) {
              num2 = 0;
            }
            flag = true;
            obj2.return();
            break;
          } else {
            num2 = num2 + 1;
          }
        }
        continue;
      }
    }
    let tmp18 = flag;
    if (tmp18) {
      obj.return();
      break;
    }
    break;
  }
}
function isAnchorIdEqual(arg0, arg1, arg2) {
  let tmp = null != arg2;
  if (tmp) {
    const _HermesInternal = HermesInternal;
    tmp = arg1 === "" + arg0 + ":" + arg2;
  }
  return tmp;
}
const GuildsNodeType = SortedGuildStore2.GuildsNodeType;
({ FastListRenderSections: closure_21, useGuildWrapperSize: closure_22 } = GuildsBarConstants);
({ jsx: closure_23, Fragment: closure_24, jsxs: closure_25 } = Fragment);
let closure_27 = { MESSAGES: "section-messages", FAVORITES: "section-favorites", CONJURE_PINNED_APPS: "section-conjure-pinned-apps", PENDING_JOIN_REQUESTS: "section-pending-join-requests", LURKING_GUILDS: "section-lurking-guilds", GUEST_GUILDS: "section-guest-guilds", UNREAD_PRIVATE_CHANNELS: "section-private-channels", CHECKPOINT_INTRO: "section-checkpoint-intro", SEPARATOR: "section-separator", GUILDS: "section-guilds" };
let result = size.fileFinishedImporting("modules/guilds_bar/native/hooks/useGuildsBarProps.tsx");

export default function useGuildsBarProps(arg0) {
  let closure_1;
  let expanded;
  let ref;
  let stateFromStoresArray3;
  let token;
  _require = arg0;
  let tmp = expanded();
  importDefault = tmp;
  let tmp2 = _require;
  const tmp3 = token;
  let obj = require("useToken");
  let tmp4 = importDefault;
  token = obj.useToken(require("native").modules.mobile.GUILD_BAR_ITEM_MARGIN);
  let rect = require("useSafeAreaInsets")();
  const top = rect.top;
  const bottom = rect.bottom;
  let obj2 = require("QuestHooks");
  const mobileQuestDockHeight = obj2.useMobileQuestDockHeight();
  let obj3 = require("useYouBarTotalHeight");
  const youBarTotalHeight = obj3.useYouBarTotalHeight();
  let obj4 = require("useYouBarTotalHeight");
  const youBarTotalHeight1 = obj4.useYouBarTotalHeight(4);
  let obj5 = top;
  let items = [mobileQuestDockHeight, top, youBarTotalHeight];
  const effect = top.useEffect(() => {
    const listInsets = GuildsBarDnDStore.getState().listInsets;
    const obj = { start: top, end: mobileQuestDockHeight + youBarTotalHeight };
    const result = listInsets.set(obj);
  }, items);
  let obj6 = require("WaterwheelsDiscoverExperiment");
  const waterwheelsDiscoverEnabled = obj6.useWaterwheelsDiscoverEnabled("guilds_bar");
  let num = 0;
  if (require("useIsFavoritesGuildVisible")()) {
    num = 1;
  }
  let tmp2Result = tmp2(tmp3[44]);
  let hasConjureGuild = tmp2Result.useHasConjureGuild("GuildsBar");
  let items1 = [youBarTotalHeight];
  let tmp12 = youBarTotalHeight;
  const tmp2Result14 = tmp2(tmp3[45]);
  const stateFromStoresArray = tmp2Result14.useStateFromStoresArray(items1, () => {
    const items = [...youBarTotalHeight.getPinnedProjectIds()];
    return items;
  });
  const useIsConjureMobileEnabled = tmp2(tmp3[46]).useIsConjureMobileEnabled;
  tmp2(tmp3[46]);
  if (hasConjureGuild) {
    hasConjureGuild = stateFromStoresArray.length > 0;
  }
  const isConjureMobileEnabled = useIsConjureMobileEnabled(hasConjureGuild, "GuildsBar");
  const items2 = [mobileQuestDockHeight];
  const items3 = [isConjureMobileEnabled, stateFromStoresArray];
  const tmp2Result16 = tmp2(tmp3[45]);
  const stateFromStoresArray1 = tmp2Result16.useStateFromStoresArray(items2, () => {
    let found;
    let project;
    const tmp = isConjureMobileEnabled;
    if (tmp) {
      found = stateFromStoresArray.filter((item) => null == project.getProject(item));
    } else {
      found = [];
    }
    return found;
  }, items3);
  const items4 = [stateFromStoresArray1];
  const effect1 = obj5.useEffect(() => {
    if (stateFromStoresArray1.length > 0) {
      const obj = ConjureActionCreators;
      const missingConjureProjects = obj.loadMissingConjureProjects(tmp);
    }
  }, items4);
  const items5 = [mobileQuestDockHeight];
  const items6 = [isConjureMobileEnabled, stateFromStoresArray];
  const tmp2Result17 = tmp2(tmp3[45]);
  const stateFromStoresArray2 = tmp2Result17.useStateFromStoresArray(items5, () => {
    let found;
    const tmp = isConjureMobileEnabled;
    if (tmp) {
      found = stateFromStoresArray.filter((item) => {
        project = project.getProject(item);
        return null != project && "user" === project.install_scope;
      });
    } else {
      found = [];
    }
    return found;
  }, items6);
  const tmp2Result18 = tmp2(tmp3[48]);
  const checkpointGuildsBarEntrypoint = tmp2Result18.useCheckpointGuildsBarEntrypoint("GuildsBar");
  const visible = checkpointGuildsBarEntrypoint.visible;
  const markAsDismissed = checkpointGuildsBarEntrypoint.markAsDismissed;
  const items7 = [stateFromStoresArray3, num, stateFromStoresArray, tmp12, mobileQuestDockHeight, isConjureMobileEnabled, bottom];
  const items8 = [isConjureMobileEnabled];
  const tmp2Result19 = tmp2(tmp3[45]);
  stateFromStoresArray3 = tmp2Result19.useStateFromStoresArray(items7, () => {
    const unreadPrivateChannelIds = PrivateChannelReadStateStore.getUnreadPrivateChannelIds();
    const items = [MessageRequestStore, SpamMessageRequestStore];
    const obj = MessageRequestUtils;
    const result = obj.filterOutMessageRequestsAndSpamById(unreadPrivateChannelIds, items);
    const tmp4 = isConjureMobileEnabled;
    if (tmp4) {
      const tmp2Result = conjurePinnedAppUnread;
      const pinnedConjureAppDmChannelIds = tmp2Result.getPinnedConjureAppDmChannelIds();
      let found = result;
      if (0 !== pinnedConjureAppDmChannelIds.size) {
        found = result.filter((item) => !pinnedConjureAppDmChannelIds.has(item));
      }
      return found;
    } else {
      return result;
    }
  }, items8);
  const items9 = [youBarTotalHeight1];
  const tmp2Result20 = tmp2(tmp3[45]);
  const stateFromStores = tmp2Result20.useStateFromStores(items9, () => youBarTotalHeight1.isConnected());
  const items10 = [stateFromStoresArray1];
  const tmp2Result21 = tmp2(tmp3[45]);
  const stateFromStoresArray4 = tmp2Result21.useStateFromStoresArray(items10, () => stateFromStoresArray1.getGeoRestrictedGuilds());
  const items11 = [waterwheelsDiscoverEnabled];
  const tmp2Result22 = tmp2(tmp3[45]);
  const stateFromStores1 = tmp2Result22.useStateFromStores(items11, () => waterwheelsDiscoverEnabled.lurkingGuildIds());
  const items12 = [markAsDismissed, visible];
  const tmp2Result23 = tmp2(tmp3[45]);
  const stateFromStoresArray5 = tmp2Result23.useStateFromStoresArray(items12, () => {
    let currentUserGuest;
    const guildIds = markAsDismissed.getGuildIds();
    return guildIds.filter((item) => currentUserGuest.isCurrentUserGuest(item));
  });
  const items13 = [stateFromStoresArray4];
  const tmp2Result24 = tmp2(tmp3[45]);
  const stateFromStores2 = tmp2Result24.useStateFromStores(items13, () => {
    const obj = { guildsNFolders: stateFromStoresArray4.getFastListGuildFolders(), version: stateFromStoresArray4.getGuildsTree().version };
    return obj;
  }, [], tmp4(tmp3[51]));
  const guildsNFolders = stateFromStores2.guildsNFolders;
  const version = stateFromStores2.version;
  const tmp25 = tmp4(tmp3[52])();
  expanded = tmp25.expanded;
  const pendingFolderNode = tmp25.pendingFolderNode;
  const items14 = [stateFromStoresArray2];
  const tmp2Result25 = tmp2(tmp3[45]);
  const stateFromStores3 = tmp2Result25.useStateFromStores(items14, () => stateFromStoresArray2.totalUnavailableGuilds);
  const tmp2Result26 = tmp2(tmp3[53]);
  const isScreenReaderEnabled = tmp2Result26.useIsScreenReaderEnabled();
  const height = tmp4(tmp3[54])({ ignoreKeyboard: true }).height;
  const items15 = [isScreenReaderEnabled, token, youBarTotalHeight, bottom, top, mobileQuestDockHeight, youBarTotalHeight1, height];
  const memo = obj5.useMemo(() => {
    let diff;
    let rect;
    const obj = { showsVerticalScrollIndicator: !isScreenReaderEnabled, scrollIndicatorInsets: rect, insetStart: top, insetEnd: mobileQuestDockHeight + 2 * token + youBarTotalHeight1, chunkBase: height };
    rect = { top: 3 * token, bottom: diff };
    if (youBarTotalHeight > 0) {
      diff = tmp2 - 16;
    } else {
      diff = bottom + 3 * tmp;
    }
    return obj;
  }, items15);
  const items16 = [, , ];
  ({ insetStart: arr18[0], insetEnd: arr18[1] } = memo);
  items16[2] = arg0;
  const callback = obj5.useCallback((arg0, arg1) => {
    if (null != arg0) {
      const tmp5 = findGuildSectionIndex(arg0);
      if (null != tmp5) {
        const current2 = ref.current;
        if (current2 != null) {
          const obj = { orientation: "visible" };
          const scrollToLocation = current2.scrollToLocation;
          const merged = Object.assign(tmp5);
          ({ insetStart: obj.paddingStart, insetEnd: obj.paddingEnd } = memo);
          scrollToLocation(obj);
        }
      }
    } else {
      const current = ref.current;
      if (current != null) {
        current.scrollTo(0, arg1);
      }
    }
  }, items16);
  let tmp30 = tmp4(tmp3[55])(callback);
  const memo1 = obj5.useMemo(() => {
    const guildId = stateFromStores.getGuildId();
    let tmp2;
    if (null != guildId) {
      tmp2 = height(guildId);
    }
    if (null != tmp2) {
      const obj = { initialScrollItem: null, initialScrollSection: null };
      ({ item: obj.initialScrollItem, section: obj.initialScrollSection } = tmp2);
      return obj;
    }
  }, []);
  const items17 = [num, stateFromStoresArray2, pendingFolderNode, stateFromStores1, stateFromStoresArray5, stateFromStoresArray3, stateFromStoresArray4, stateFromStores3, stateFromStores, guildsNFolders, memo1, version, expanded, token, tmp, waterwheelsDiscoverEnabled, visible, markAsDismissed];
  let obj7 = {
    listProps: memo,
    listDataProps: obj5.useMemo(() => {
      let conjurePinnedProjectIds;
      let geoRestrictedGuilds;
      let guestGuildIds;
      let lurkingGuildsIds;
      let privateChannelIds;
      let tmp;
      let items = [1, num, stateFromStoresArray2.length];
      num = 0;
      if (null != pendingFolderNode) {
        const tmp2 = expanded;
        let num2 = 1;
        if (expanded) {
          num2 = tmp.children.length;
        }
        num = num2;
      }
      items[3] = num;
      items[4] = stateFromStores1.length;
      items[5] = stateFromStoresArray5.length;
      items[6] = Math.min(stateFromStoresArray3.length, 10);
      let num3 = 0;
      if (visible) {
        num3 = 1;
      }
      items[7] = num3;
      items[8] = 1;
      for (const item10032 of guildsNFolders) {
        let element = item10032;
        if (item10032.type === stateFromStores1.GUILD) {
          let arr = items.push(1);
        } else {
          let tmp4 = item10032;
          if (element.type === tmp3.FOLDER) {
            let tmp5 = item10032;
            let push = items.push;
            if (element.expanded) {
              let tmp7 = item10032;
              let arr3 = push(element.children.length);
            } else {
              let arr11 = push(1);
            }
          }
        }
        continue;
      }
      if (stateFromStoresArray4.length > 0) {
        items.push(arr2.length);
      }
      const items1 = [];
      let tmp11 = stateFromStores3;
      if (stateFromStores3 > 0) {
        items1.push("unavailable-guilds");
      }
      let tmp13 = stateFromStores;
      if (tmp13) {
        tmp13 = 0 === guildsNFolders.length;
      }
      if (tmp13) {
        tmp13 = 0 === tmp11;
      }
      if (tmp13) {
        items1.push("empty-nux");
      }
      const tmp16 = waterwheelsDiscoverEnabled;
      if (tmp16) {
        items1.push("waterwheels");
      }
      items1.push("create-join-guild");
      let obj = {
        sections: items,
        sectionSize(arg0) {
          if (arg0 !== guildsNFolders.PENDING_JOIN_REQUESTS) {
            num = 0;
            if (arg0 >= guildsNFolders.GUILDS) {
              let num2 = 0;
              if (null != tmp[arg0 - guildsNFolders.GUILDS]) {
                num2 = 0;
                if (tmp[arg0 - guildsNFolders.GUILDS].type === stateFromStores1.FOLDER) {
                  num2 = tmp3;
                }
              }
              num = num2;
            }
          } else {
            num = tmp3;
          }
          return num;
        },
        itemSize(SPEAKER, arg1) {
          num = closure_1_1;
          if (guildsNFolders.MESSAGES !== SPEAKER) {
            num = tmp4;
            if (guildsNFolders.FAVORITES !== SPEAKER) {
              num = tmp4;
              if (guildsNFolders.CONJURE_PINNED_APPS !== SPEAKER) {
                num = tmp4;
                if (guildsNFolders.LURKING_GUILDS !== SPEAKER) {
                  num = tmp4;
                  if (guildsNFolders.GUEST_GUILDS !== SPEAKER) {
                    num = tmp4;
                    if (guildsNFolders.CHECKPOINT_INTRO !== SPEAKER) {
                      let num6 = arg1;
                      if (guildsNFolders.UNREAD_PRIVATE_CHANNELS === SPEAKER) {
                        if (num6 == null) {
                          num6 = -1;
                        }
                        let num7 = 0;
                        if (null != tmp2[num6]) {
                          num7 = tmp4;
                        }
                        num = num7;
                      } else if (guildsNFolders.SEPARATOR === SPEAKER) {
                        num = 1 + 2 * tmp5;
                      } else if (guildsNFolders.PENDING_JOIN_REQUESTS === SPEAKER) {
                        let num3 = 0;
                        if (null != num6) {
                          num3 = 0;
                          if (null != pendingFolderNode) {
                            num3 = 0;
                            if (pendingFolderNode.expanded) {
                              num3 = 0;
                              if (null != pendingFolderNode.children[num6]) {
                                num3 = tmp4;
                              }
                            }
                          }
                        }
                        num = num3;
                      } else {
                        num = 0;
                        if (null != num6) {
                          const diff = SPEAKER - tmp6.GUILDS;
                          if (guildsNFolders.length < diff) {
                            const element = arr[diff];
                            let num2 = 0;
                            if (null != element) {
                              num2 = 0;
                              if (element.type !== stateFromStores1.ROOT) {
                                if (element.type !== stateFromStores1.GUILD) {
                                  if (element.type !== stateFromStores1.FOLDER) {
                                    num2 = tmp4;
                                  } else {
                                    num2 = 0;
                                    if (element.expanded) {
                                      num2 = 0;
                                    }
                                  }
                                } else {
                                  num2 = 0;
                                }
                              }
                            }
                            num = num2;
                          } else {
                            num = tmp4;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          return num;
        },
        footerSize() {
          const result = items1.length * closure_1;
          const result1 = 2 * token;
          let sum = result;
          if (items1.includes("waterwheels")) {
            sum = result + (1 + result1);
          }
          return sum + 8;
        },
        renderSection(arg0) {
          let tmp5;
          if (arg0 >= guildsNFolders.GUILDS) {
            tmp5 = null;
            if (tmp[arg0 - guildsNFolders.GUILDS].type === stateFromStores1.FOLDER) {
              const obj3 = { id: null, expanded: null, name: null, color: null, childNodes: null };
              ({ id: obj2.id, expanded: obj2.expanded, name: obj2.name, color: obj2.color, children: obj2.childNodes } = tmp[arg0 - guildsNFolders.GUILDS]);
              tmp5 = pendingFolderNode(closure_1(token[19]), obj3);
            }
          } else {
            tmp5 = null;
            if (arg0 === guildsNFolders.PENDING_JOIN_REQUESTS) {
              tmp5 = null;
              if (null != closure_1_23) {
                const obj = { id: null, expanded: null, childNodes: null };
                ({ id: obj.id, expanded: obj.expanded, children: obj.childNodes } = closure_1_23);
                tmp5 = pendingFolderNode(closure_1(token[20]), obj);
              }
            }
          }
          return tmp5;
        },
        renderItem(arg0, arg1) {
          let tmp10;
          if (guildsNFolders.MESSAGES === arg0) {
            tmp10 = pendingFolderNode(closure_1(token[21]), {});
          } else if (guildsNFolders.FAVORITES === arg0) {
            tmp10 = pendingFolderNode(closure_1(token[22]), {});
          } else if (guildsNFolders.CONJURE_PINNED_APPS === arg0) {
            let tmp50 = null;
            if (null != tmp[arg1]) {
              const obj2 = { projectId: tmp[arg1] };
              tmp50 = pendingFolderNode(closure_1(token[23]), obj2);
            }
            tmp10 = tmp50;
          } else if (guildsNFolders.LURKING_GUILDS === arg0) {
            let tmp45 = null;
            if (null != tmp3[arg1]) {
              const obj3 = { guildId: tmp3[arg1] };
              tmp45 = pendingFolderNode(closure_1(token[24]), obj3);
            }
            tmp10 = tmp45;
          } else if (guildsNFolders.GUEST_GUILDS === arg0) {
            let tmp40 = null;
            if (null != tmp4[arg1]) {
              const obj4 = { guildId: tmp4[arg1] };
              tmp40 = pendingFolderNode(closure_1(token[24]), obj4);
            }
            tmp10 = tmp40;
          } else if (guildsNFolders.UNREAD_PRIVATE_CHANNELS === arg0) {
            let tmp35 = null;
            if (null != tmp2[arg1]) {
              const obj5 = { channelId: tmp2[arg1] };
              tmp35 = pendingFolderNode(closure_1(token[25]), obj5);
            }
            tmp10 = tmp35;
          } else if (guildsNFolders.CHECKPOINT_INTRO === arg0) {
            const obj6 = { markAsDismissed: tmp7 };
            tmp10 = pendingFolderNode(closure_1(token[26]), obj6);
          } else if (guildsNFolders.SEPARATOR === arg0) {
            tmp10 = pendingFolderNode(closure_1(token[27]), {});
          } else if (guildsNFolders.PENDING_JOIN_REQUESTS === arg0) {
            tmp10 = null;
            if (null != pendingFolderNode) {
              let tmp23 = null;
              if (null != pendingFolderNode.children[arg1]) {
                tmp23 = null;
                if (pendingFolderNode.children[arg1].type === stateFromStores1.GUILD) {
                  const obj7 = { guildId: pendingFolderNode.children[arg1].id };
                  tmp23 = pendingFolderNode(closure_1(token[28]), obj7);
                }
              }
              tmp10 = tmp23;
            }
          } else {
            const diff = arg0 - tmp8.GUILDS;
            if (diff >= guildsNFolders.length) {
              let tmp17 = null;
              if (null != tmp5[arg1]) {
                const obj8 = { restrictedGuild: tmp5[arg1] };
                tmp17 = pendingFolderNode(closure_1(token[29]), obj8);
              }
              tmp10 = tmp17;
            } else {
              const element = arr[diff];
              tmp10 = null;
              if (null != element) {
                tmp10 = null;
                if (element.type !== stateFromStores1.ROOT) {
                  if (element.type !== stateFromStores1.GUILD) {
                    let tmp11 = element;
                    if (element.type === stateFromStores1.FOLDER) {
                      tmp11 = element.children[arg1];
                    }
                    let tmp12 = null;
                    if (null != tmp11) {
                      tmp12 = null;
                      if (tmp11.type === stateFromStores1.GUILD) {
                        const obj = { guildId: tmp11.id };
                        tmp12 = pendingFolderNode(closure_1(token[24]), obj);
                      }
                    }
                    tmp10 = tmp12;
                  } else {
                    tmp10 = null;
                  }
                }
              }
            }
          }
          return tmp10;
        },
        renderFooter() {
          const obj = {
            children: items1.map((item) => {
              if ("unavailable-guilds" === item) {
                return pendingFolderNode(closure_1_1(closure_1_2[31]), {}, item);
              } else if ("empty-nux" === item) {
                return pendingFolderNode(closure_1_1(closure_1_2[32]), {}, item);
              } else if ("waterwheels" === item) {
                return pendingFolderNode(closure_1_1(closure_1_2[33]), {}, item);
              } else if ("create-join-guild" === item) {
                return pendingFolderNode(closure_1_1(closure_1_2[34]), {}, item);
              }
            })
          };
          const tmp = GuildsBarFooterWrapperDefault;
          return sidebars(tmp, obj);
        },
        getRecyclerKey(SECTION, section, item1) {
          if (section >= guildsNFolders.GUILDS) {
            const element = guildsNFolders[section - tmp3.GUILDS];
            if (null != element) {
              if (element.type !== stateFromStores1.ROOT) {
                if (element.type === stateFromStores1.FOLDER) {
                  if (null == item1) {
                    const _HermesInternal2 = HermesInternal;
                    return "" + element.id;
                  }
                }
                const _HermesInternal = HermesInternal;
                return "" + element.id;
              }
            }
          }
        },
        renderAccessory(memo1) {
          let items;
          const obj = { children: items };
          items = [, ];
          const obj2 = { scrollPosition: memo1.scrollPosValue };
          items[0] = pendingFolderNode(closure_1_1(token[35]), obj2);
          const obj3 = { fastList: memo1 };
          items[1] = pendingFolderNode(closure_1_1(token[36]), obj3);
          return isScreenReaderEnabled(stateFromStores3, obj);
        },
        getAnchorIdFromIndex(arg0, arg1) {
          const obj = stateFromStoresArray5;
          if (null == stateFromStoresArray5.getState().dropSpecs) {
            if (null == obj.getState().dragSpecs) {
              let SEPARATOR;
              if (guildsNFolders.MESSAGES === arg0) {
                SEPARATOR = memo.MESSAGES;
              } else if (guildsNFolders.FAVORITES === arg0) {
                SEPARATOR = memo.FAVORITES;
              } else if (guildsNFolders.CONJURE_PINNED_APPS === arg0) {
                let CONJURE_PINNED_APPS;
                if (null == arg1) {
                  CONJURE_PINNED_APPS = memo.CONJURE_PINNED_APPS;
                } else {
                  const _HermesInternal6 = HermesInternal;
                  CONJURE_PINNED_APPS = "" + memo.CONJURE_PINNED_APPS + ":" + tmp2[arg1];
                }
                SEPARATOR = CONJURE_PINNED_APPS;
              } else if (guildsNFolders.PENDING_JOIN_REQUESTS === arg0) {
                if (null == arg1) {
                  SEPARATOR = memo.PENDING_JOIN_REQUESTS;
                } else {
                  let id1;
                  if (pendingFolderNode != null) {
                    if (pendingFolderNode.children[arg1] != null) {
                      id1 = tmp27.id;
                    }
                  }
                  let combined;
                  if (null != id1) {
                    const _HermesInternal5 = HermesInternal;
                    combined = "" + memo.PENDING_JOIN_REQUESTS + ":" + id1;
                  }
                  SEPARATOR = combined;
                }
              } else if (guildsNFolders.LURKING_GUILDS === arg0) {
                let LURKING_GUILDS;
                if (null == arg1) {
                  LURKING_GUILDS = memo.LURKING_GUILDS;
                } else {
                  const _HermesInternal4 = HermesInternal;
                  LURKING_GUILDS = "" + memo.LURKING_GUILDS + ":" + tmp3[arg1];
                }
                SEPARATOR = LURKING_GUILDS;
              } else if (guildsNFolders.GUEST_GUILDS === arg0) {
                let GUEST_GUILDS;
                if (null == arg1) {
                  GUEST_GUILDS = memo.GUEST_GUILDS;
                } else {
                  const _HermesInternal3 = HermesInternal;
                  GUEST_GUILDS = "" + memo.GUEST_GUILDS + ":" + tmp4[arg1];
                }
                SEPARATOR = GUEST_GUILDS;
              } else if (guildsNFolders.UNREAD_PRIVATE_CHANNELS === arg0) {
                let UNREAD_PRIVATE_CHANNELS;
                if (null == arg1) {
                  UNREAD_PRIVATE_CHANNELS = memo.UNREAD_PRIVATE_CHANNELS;
                } else {
                  const _HermesInternal2 = HermesInternal;
                  UNREAD_PRIVATE_CHANNELS = "" + memo.UNREAD_PRIVATE_CHANNELS + ":" + tmp5[arg1];
                }
                SEPARATOR = UNREAD_PRIVATE_CHANNELS;
              } else if (guildsNFolders.CHECKPOINT_INTRO === arg0) {
                SEPARATOR = memo.CHECKPOINT_INTRO;
              } else if (guildsNFolders.SEPARATOR === arg0) {
                SEPARATOR = memo.SEPARATOR;
              } else {
                let id;
                const GUILDS = tmp8.GUILDS;
                const diff = arg0 - tmp8.GUILDS;
                if (null == guildsNFolders[diff]) {
                  let tmp10;
                  if (diff >= guildsNFolders.length) {
                    if (null != arg1) {
                      let id2;
                      if (tmp7[arg1] != null) {
                        id2 = tmp11.id;
                      }
                      tmp10 = id2;
                    }
                  }
                  id = tmp10;
                } else if (null == arg1) {
                  id = tmp39.id;
                } else if (guildsNFolders[diff].children[arg1] != null) {
                  id = tmp9.id;
                }
                if (null != id) {
                  const _HermesInternal = HermesInternal;
                  SEPARATOR = "" + memo.GUILDS + ":" + id;
                }
              }
              return SEPARATOR;
            }
          }
        },
        getAnchorIndexFromId(id) {
          let constants2;
          function getAnchorIndexFromId(arg0) {
            let id;
            ({ id, conjurePinnedProjectIds, lurkingGuildsIds, guestGuildIds, privateChannelIds, guildsNFolders, pendingFolderNode, geoRestrictedGuilds } = arg0);
            if (constants2.MESSAGES === id) {
              return { section: constants.MESSAGES };
            } else if (constants2.FAVORITES === id) {
              return { section: constants.FAVORITES };
            } else if (constants2.CONJURE_PINNED_APPS === id) {
              return { section: constants.CONJURE_PINNED_APPS };
            } else if (constants2.PENDING_JOIN_REQUESTS === id) {
              return { section: constants.PENDING_JOIN_REQUESTS };
            } else if (constants2.LURKING_GUILDS === id) {
              return { section: constants.LURKING_GUILDS };
            } else if (constants2.GUEST_GUILDS === id) {
              return { section: constants.GUEST_GUILDS };
            } else if (constants2.UNREAD_PRIVATE_CHANNELS === id) {
              return { section: constants.UNREAD_PRIVATE_CHANNELS };
            } else if (constants2.CHECKPOINT_INTRO === id) {
              return { section: constants.CHECKPOINT_INTRO };
            } else if (constants2.SEPARATOR === id) {
              return { section: constants.SEPARATOR };
            } else if (id.startsWith(constants2.CONJURE_PINNED_APPS)) {
              let num14 = 0;
              for (const item10188 of conjurePinnedProjectIds) {
                if (closure_1_28(constants2.CONJURE_PINNED_APPS, id, item10188)) {
                  let obj18 = { section: constants.CONJURE_PINNED_APPS, item: num14 };
                  obj14.return();
                  return obj18;
                } else {
                  num14 = num14 + 1;
                  continue;
                }
              }
            } else if (id.startsWith(constants2.LURKING_GUILDS)) {
              let num12 = 0;
              for (const item10170 of lurkingGuildsIds) {
                if (closure_1_28(constants2.LURKING_GUILDS, id, item10170)) {
                  let obj19 = { section: constants.LURKING_GUILDS, item: num12 };
                  obj12.return();
                  return obj19;
                } else {
                  num12 = num12 + 1;
                  continue;
                }
              }
            } else {
              if (id.startsWith(constants2.PENDING_JOIN_REQUESTS)) {
                if (null != pendingFolderNode) {
                  num = 0;
                  const children2 = pendingFolderNode.children;
                  for (const item10031 of children2) {
                    if (closure_1_28(constants2.PENDING_JOIN_REQUESTS, id, item10031.id)) {
                      let obj = { section: constants.PENDING_JOIN_REQUESTS, item: num };
                      obj25.return();
                      return obj;
                    } else {
                      num = num + 1;
                      continue;
                    }
                  }
                }
              }
              const tmp15 = constants2;
              if (id.startsWith(constants2.GUEST_GUILDS)) {
                let num10 = 0;
                for (const item10152 of guestGuildIds) {
                  if (closure_1_28(constants2.GUEST_GUILDS, id, item10152)) {
                    let obj20 = { section: constants.GUEST_GUILDS, item: num10 };
                    obj10.return();
                    return obj20;
                  } else {
                    num10 = num10 + 1;
                    continue;
                  }
                }
              } else {
                if (id.startsWith(tmp15.UNREAD_PRIVATE_CHANNELS)) {
                  let num4 = 0;
                  for (const item10063 of privateChannelIds) {
                    if (closure_1_28(constants2.UNREAD_PRIVATE_CHANNELS, id, item10063)) {
                      let obj21 = { section: constants.UNREAD_PRIVATE_CHANNELS, item: num4 };
                      obj2.return();
                      return obj21;
                    } else {
                      num4 = num4 + 1;
                      continue;
                    }
                  }
                }
                if (id.startsWith(constants2.GUILDS)) {
                  let num6 = 0;
                  let num7 = 0;
                  for (const item10087 of guildsNFolders) {
                    let tmp29 = item10087;
                    if (closure_1_28(constants2.GUILDS, id, item10087.id)) {
                      let obj22 = { section: num6 + constants.GUILDS };
                      obj4.return();
                      return obj22;
                    } else {
                      let children = tmp29.children;
                      for (const item10101 of children) {
                        if (closure_1_28(constants2.GUILDS, id, item10101.id)) {
                          let obj23 = { section: num6 + constants.GUILDS, item: num7 };
                          obj5.return();
                          obj4.return();
                          return obj23;
                        } else {
                          num7 = num7 + 1;
                          continue;
                        }
                      }
                      num6 = num6 + 1;
                      num7 = 0;
                      continue;
                    }
                  }
                  let num8 = 0;
                  for (const item10131 of geoRestrictedGuilds) {
                    if (closure_1_28(constants2.GUILDS, id, item10131.id)) {
                      let obj24 = { section: num6 + constants.GUILDS, item: num8 };
                      obj8.return();
                      return obj24;
                    } else {
                      num8 = num8 + 1;
                      continue;
                    }
                  }
                }
              }
            }
          }
          let obj = { id, conjurePinnedProjectIds, lurkingGuildsIds, guestGuildIds, privateChannelIds, guildsNFolders, pendingFolderNode, geoRestrictedGuilds };
          return getAnchorIndexFromId(obj);
        }
      };
      const merged = Object.assign(memo1);
      return obj;
    }, items17)
  };
  return obj7;
};
