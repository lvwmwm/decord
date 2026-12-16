// Module ID: 18690
// Function ID: 18691
// Name: WaterwheelsDiscoverPanel
// Dependencies: [5, 32, 19, 17, 1249, 9062, 502, 1390, 9075, 1071, 21, 575, 5310, 5740, 18691, 18696, 9078, 17338, 18712, 9074, 18715, 18721, 1501, 5852, 9076, 8346, 18724, 18725, 7697, 18751, 18752, 1114, 2697, 9072, 504, 18731, 18457, 12284, 1245, 2]
// Exports: default

// Module 18690 (WaterwheelsDiscoverPanel)
import nativeDefault from "native" /* 575 */;
import openUserSettings from "openUserSettings" /* 8346 */;
import WaterwheelsDiscoverContentTypesExperiment from "WaterwheelsDiscoverContentTypesExperiment" /* 9076 */;
import useWaterwheelsDiscoverAnalytics from "useWaterwheelsDiscoverAnalytics" /* 18721 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 18731 */;
import WaterwheelsDiscoverStatusDefault from "WaterwheelsDiscoverStatus" /* 18752 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1249 */;
import ICYMIStore from "ICYMIStore" /* 9062 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1390 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 9075 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c4, closure_0, closure_2, closure_21, closure_4, closure_5, constants, currentUser, dependencyMap, disposeResult, item;

let closure_14;
let closure_15;
let closure_16;
let closure_17;
let map1;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
function keyExtractor(key) {
  return key.key;
}
function getItemType(card) {
  let str = "announcement";
  if (!("announcement" in card)) {
    let str3;
    if ("post" !== card.card.layout.type) {
      str3 = card.card.layout.type;
    } else {
      str3 = "connection_post";
    }
    str = str3;
  }
  return str;
}
function WaterwheelsDiscoverFeed(enabled) {
  let FlashList;
  let announcementSlot;
  let c3;
  let closure_8;
  let entries;
  let intl;
  let items12;
  let obj5;
  let obj6;
  let obj8;
  let retry;
  let snapshot;
  let status;
  let tmp14;
  let tmp39Result2;
  let tmp7;
  let trackAction;
  let visibilityInitialized;
  enabled = enabled.enabled;
  let waterwheelsActions;
  _asyncToGenerator = undefined;
  _slicedToArray = undefined;
  react = undefined;
  entries = undefined;
  announcementSlot = undefined;
  closure_8 = undefined;
  let loadId2;
  let announcement;
  let visible;
  trackAction = undefined;
  let trackScroll;
  constants = undefined;
  let str2;
  let combined;
  let closure_17;
  let callback1;
  let ref;
  let callback2;
  let callback3;
  let callback4;
  let callback5;
  let tmp = callback4();
  _require = tmp;
  let tmp2 = _require;
  let tmp3 = waterwheelsActions;
  let obj = require("useYouBarTotalHeight");
  let youBarTotalHeight = obj.useYouBarTotalHeight();
  let obj2 = require("useWaterwheelsActions");
  waterwheelsActions = obj2.useWaterwheelsActions();
  let obj3 = react;
  let tmp6 = _slicedToArray(react.useState(false), 2);
  [tmp7, c3] = tmp6;
  _slicedToArray = react.useRef(false);
  react = react.useRef(null);
  const effect = react.useEffect(() => () => {
    const current = ref.current;
    let currentResult;
    if (current != null) {
      currentResult = current();
    }
    return currentResult;
  }, []);
  let tmp9 = _asyncToGenerator;
  let tmp11 = youBarTotalHeight;
  const callback = react.useCallback(_asyncToGenerator(async function(arg0, value) {
    let discoverSnapshot;
    let tmp27Result4;
    let v0;
    let v1;
    if (c4 === 2) {
      c4 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      str2 = "error";
      const flag = true;
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          const tmp4 = youBarTotalHeight;
          if (0 === youBarTotalHeight) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = tmp;
              if (!ref.current) {
                if (!pickerOpen.isPickerOpen()) {
                  ref.current = true;
                  const tmp26 = v0(true);
                  const tmp27 = youBarTotalHeight;
                  const tmp28 = waterwheelsActions;
                  let obj3 = youBarTotalHeight(waterwheelsActions[19]);
                  if (obj3.hasDiscoverRequestInFlight()) {
                    const tmp27Result = tmp27(tmp28[19]);
                    ref.current = tmp27Result.subscribeDiscoverRequests(v0(async (arg0, value) => {
                      if (c4 === 2) {
                        c4 = 3;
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
                        try {
                          c4 = 2;
                          if (0 === c1) {
                            if (arg0 === 1) {
                              c4 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c4 = 3;
                              const obj3 = { value, done: true };
                              return obj3;
                            } else {
                              closure_0 = tmp;
                              const obj7 = c1(closure_2[19]);
                              if (!obj7.hasDiscoverRequestInFlight()) {
                                const current = ref.current;
                                const tmp11 = ref;
                                if (current != null) {
                                  current();
                                }
                                tmp11.current = null;
                                c3 = 1;
                                const tmp30Result = c1(closure_2[19]);
                                const result = tmp30Result.hasDiscoverJoinSinceLoad() && "error" !== discoverSnapshot.getDiscoverSnapshot().status;
                                if (result) {
                                  const tmp30Result2 = c1(closure_2[19]);
                                  c1 = 2;
                                  c4 = 1;
                                  const obj4 = { value: tmp30Result2.fetchDehydrated({ isDiscoverPullRefresh: true }), done: false };
                                  return obj4;
                                }
                              }
                              c4 = 3;
                              return { value: "IconComponent", done: "IconComponent" };
                            }
                          } else if (1 === tmp4) {
                            c3 = 0;
                            closure_128_4.current = false;
                            closure_128_3(false);
                            throw closure_2;
                          } else if (arg0 === 1) {
                            c4 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c3 = 0;
                            closure_128_4.current = false;
                            closure_128_3(false);
                            c4 = 3;
                            const obj = { value, done: true };
                            return obj;
                          }
                          c3 = 0;
                          closure_128_4.current = false;
                          closure_128_3(false);
                        } catch (tmp19) {
                          closure_2 = tmp19;
                          if (0 === c3) {
                            c4 = 3;
                            throw tmp19;
                          } else {
                            c1 = 1;
                          }
                        }
                      }
                    }));
                  } else {
                    v0 = 1;
                    discoverSnapshot = discoverSnapshot.getDiscoverSnapshot();
                    if ("success" === discoverSnapshot.status) {
                      const tmp27Result3 = tmp27(tmp28[19]);
                      if (tmp27Result3.shouldSkipDiscoverPullRefresh()) {
                        const self = this;
                        const self2 = this;
                        const promise = new Promise((arg0) => setTimeout(arg0, 400));
                        youBarTotalHeight = 3;
                        c4 = 1;
                        const obj5 = { value: promise, done: false };
                        return obj5;
                      }
                    }
                    const obj6 = { isDiscoverPullRefresh: true, forceRefresh: "error" === discoverSnapshot.status };
                    youBarTotalHeight = 2;
                    c4 = 1;
                    let obj7 = { value: tmp27Result4.fetchDehydrated(obj6), done: false };
                    tmp27Result4 = tmp27(tmp28[19]);
                    return obj7;
                  }
                }
              }
            }
          } else if (1 === tmp4) {
            const tmp19 = waterwheelsActions;
            v0 = 0;
            closure_128_4.current = false;
            const tmp22 = closure_128_3(false);
            throw waterwheelsActions;
          } else {
            if (2 === tmp4) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                v0 = 0;
                closure_128_4.current = false;
                const tmp16 = closure_128_3(false);
                c4 = 3;
                const obj8 = { value, done: true };
                return obj8;
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              v0 = 0;
              closure_128_4.current = false;
              const tmp8 = closure_128_3(false);
              c4 = 3;
              let obj = { value, done: true };
              return obj;
            }
            v0 = 0;
            closure_128_4.current = false;
            let tmp11 = closure_128_3;
            closure_128_3(false);
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp35) {
          waterwheelsActions = tmp35;
          if (0 === v0) {
            c4 = 3;
            throw tmp35;
          } else {
            youBarTotalHeight = 1;
          }
        }
      }
    }
  }), []);
  let tmp12 = youBarTotalHeight(waterwheelsActions[20])(enabled);
  ({ snapshot, entries } = tmp12);
  ({ status, retry, announcementSlot } = tmp12);
  [, closure_8] = react.useState(Date.now);
  let tmp15 = "cards" === status;
  let tmp16 = null;
  if (tmp15) {
    let loadId1;
    if (announcementSlot != null) {
      loadId1 = announcementSlot.loadId;
    }
    tmp16 = null;
    if (loadId1 === snapshot.loadId) {
      tmp16 = null;
      if (tmp14 < announcementSlot.expiresAt) {
        tmp16 = announcementSlot;
      }
    }
  }
  loadId2 = undefined;
  if (tmp16 != null) {
    loadId2 = tmp16.loadId;
  }
  announcement = undefined;
  if (tmp16 != null) {
    announcement = tmp16.announcement;
  }
  let items = [announcement, entries, loadId2];
  const memo = obj3.useMemo(() => {
    if (null != announcement) {
      let items;
      if (null != loadId2) {
        const _HermesInternal = HermesInternal;
        items = [{ key: "" + loadId2 + ":" + announcement.itemId, loadId: loadId2, announcement }];
        const obj = { key: "" + loadId2 + ":" + announcement.itemId, loadId: loadId2, announcement };
        HermesBuiltin.arraySpread(items, entries, 1);
      }
      return items;
    }
    items = entries;
  }, items);
  let tmp22 = null;
  const tmp11Result = tmp11(tmp3[21]);
  if (snapshot.hasSnapshot) {
    let str = snapshot.loadId;
    if (str == null) {
      str = "none";
    }
    tmp22 = str;
  }
  const tmp11ResultResult = tmp11Result(tmp22, memo);
  visible = tmp11ResultResult.visible;
  ({ visibilityInitialized, trackAction } = tmp11ResultResult);
  trackScroll = tmp11ResultResult.trackScroll;
  const viewabilityConfigCallbackPairs = tmp11ResultResult.viewabilityConfigCallbackPairs;
  constants = obj3.useRef(0);
  str2 = "status";
  if (tmp15) {
    let loadId = snapshot.loadId;
    if (loadId == null) {
      loadId = callback1;
    }
    let _HermesInternal = HermesInternal;
    str2 = "cards:" + loadId;
  }
  let tmp24 = tmp15 && "error" === snapshot.status;
  const width = tmp11(tmp3[22])().width;
  const tmp2Result = tmp2(tmp3[23]);
  combined = "" + str2 + ":" + tmp24 + ":" + width + ":" + tmp2Result.useFontScale();
  closure_17 = obj3.useRef({ listKey: str2, headerKey: combined, slotY: null, scrollY: 0 });
  const items1 = [combined, str2];
  const layoutEffect = obj3.useLayoutEffect(() => {
    let num;
    const current = closure_17.current;
    const obj = { listKey: str2, headerKey: combined, slotY: null, scrollY: num };
    num = 0;
    const tmp = closure_17;
    if (current.listKey === str2) {
      num = current.scrollY;
    }
    tmp.current = obj;
  }, items1);
  const items2 = [announcementSlot, visible];
  const effect1 = obj3.useEffect(() => {
    if (null != announcementSlot) {
      const _Date = Date;
      closure_8(Date.now());
      const _setTimeout = setTimeout;
      const _Math = Math;
      const _Date2 = Date;
      const timeout = setTimeout(() => closure_1_8(Date.now()), Math.max(0, tmp.expiresAt - Date.now()));
      return () => clearTimeout(closure_0);
    }
  }, items2);
  const items3 = [combined, loadId2, visible, youBarTotalHeight];
  callback1 = obj3.useCallback(() => {
    const current = closure_17.current;
    const slotY = current.slotY;
    const tmp2 = visible;
    if (tmp2) {
      if (null != loadId2) {
        if (current.headerKey === combined) {
          if (null != slotY) {
            const diff = slotY - tmp;
            try {
              const result = diff >= 0 && tmp8 >= PX_40 && ICYMIStore.claimDiscoverAnnouncementExposure(tmp3);
              if (result) {
                const obj = WaterwheelsDiscoverContentTypesExperiment;
                const result1 = obj.trackDiscoverAnnouncementExposure(WaterwheelsDiscoverPanel_str);
              }
            } catch (err) {
            }
          }
        }
      }
    }
  }, items3);
  const items4 = [callback1];
  const effect2 = obj3.useEffect(callback1, items4);
  ref = obj3.useRef(false);
  const tmp2Result2 = tmp2(tmp3[20]);
  const waterwheelsDiscoverInitialRequest = tmp2Result2.useWaterwheelsDiscoverInitialRequest(enabled, visible, snapshot);
  const useCallback = obj3.useCallback;
  _require = tmp9((arg0, arg1, arg2) => {
    closure_0 = arg0;
    let closure_1 = arg1;
    let onJoinSettled = arg2;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    return (function*(arg0, value, arg2) {
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              onJoinSettled = undefined;
              onJoinSettled = closure_1_12(closure_0, closure_1, onJoinSettled);
              c6 = 0;
            }
          } else if (1 === c7) {
            c6 = 0;
          } else if (2 === c7) {
            c6 = 0;
            const obj3 = onJoinSettled;
            const tmp12 = closure_5;
            if (onJoinSettled != null) {
              disposeResult = obj3.dispose();
            }
            throw tmp12;
          } else {
            if (3 === c7) {
              c6 = 2;
            } else {
              if (4 === c7) {
                if (arg0 === 1) {
                  c8 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  disposeResult = onJoinSettled;
                  if (onJoinSettled != null) {
                    disposeResult.dispose();
                  }
                  c8 = 3;
                  return { value, done: true };
                }
              } else if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 0;
                disposeResult = onJoinSettled;
                if (onJoinSettled != null) {
                  disposeResult.dispose();
                }
                c8 = 3;
                return { value, done: true };
              }
              c6 = 2;
            }
            c6 = 0;
            disposeResult = onJoinSettled;
            if (onJoinSettled != null) {
              disposeResult.dispose();
            }
            c8 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
          c6 = 3;
          disposeResult = closure_1.type;
          if (disposeResult === closure_0(waterwheelsActions[16]).WaterwheelsActionType.OPEN_GAME) {
            const obj6 = closure_0(waterwheelsActions[18]);
            disposeResult = obj6.openWaterwheelsGame(closure_1.value.game_id, { hideClaim: true, hideLinks: true });
            c7 = 4;
            c8 = 1;
            return { value: disposeResult, done: false };
          } else {
            disposeResult = undefined;
            const tmp41 = onJoinSettled;
            const tmp42 = closure_1;
            if (onJoinSettled != null) {
              disposeResult = onJoinSettled.onJoinSettled;
            }
            const obj8 = { source: constants.WATERWHEELS_DISCOVER, loadId: closure_0.loadId };
            disposeResult = tmp41(tmp42, disposeResult, obj8);
            c7 = 5;
            c8 = 1;
            return { value: disposeResult, done: false };
          }
        } catch (tmp28) {
          closure_5 = tmp28;
          if (0 === c6) {
            c8 = 3;
            throw tmp28;
          } else if (1 === c6) {
            c7 = 1;
          } else if (2 === c6) {
            c7 = 2;
          } else {
            c7 = 3;
          }
        }
      }
    })();
  });
  const items5 = [waterwheelsActions, trackAction];
  callback2 = useCallback(function() {
    return closure_0(...arguments);
  }, items5);
  const items6 = [callback2, trackAction];
  callback3 = obj3.useCallback((dependencyMap, guildId) => {
    function openDiscoverProfile(guildId, arg1) {
      let obj2;
      let obj3;
      let tmp;
      let tmp4;
      dependencyMap = arg1;
      const sum = closure_21 + 1;
      closure_21 = sum;
      const text = `WaterwheelsDiscoverProfile:${tmp}`;
      let closure_1 = text;
      const tmp3 = dependencyMap(closure_2[13]);
      let obj = { key: text, content: closure_15(tmp4, obj2) };
      const showActionSheet = tmp3.showActionSheet;
      obj2 = { guildId: guildId.guildId, guildName: guildId.name, footerAction: closure_15(dependencyMap(closure_2[15]).ServerActionButton, obj3) };
      obj3 = {
        server: guildId,
        fullWidth: true,
        onAction: function handleSheetAction(type, arg1) {
          const tmp = waterwheelsActions;
          if (type.type === dependencyMap(waterwheelsActions[16]).WaterwheelsActionType.OPEN_GUILD) {
            const obj = youBarTotalHeight(tmp[13]);
            obj.hideActionSheet(closure_1);
          }
          dependencyMap(type, arg1);
        }
      };
      tmp4 = closure_1(closure_2[14]);
      showActionSheet(obj);
    }
    try {
      let tmp = trackAction;
      let obj = { type: "guild_profile", guildId: guildId.guildId };
      trackAction(dependencyMap, obj, "identity");
    } catch (err) {
    }
    let tmp3 = openDiscoverProfile(guildId, (arg0, arg1) => callback2(dependencyMap, arg0, arg1));
  }, items6);
  const items7 = [trackAction];
  callback4 = obj3.useCallback((dependencyMap, provider) => {
    try {
      const obj = { type: "connection_settings", provider };
      trackAction(dependencyMap, obj, "button");
    } catch (err) {
    }
    const obj2 = openUserSettings;
    const obj3 = { screen: constants.CONNECTIONS };
    obj2.openUserSettings(obj3);
  }, items7);
  const items8 = [trackAction];
  callback5 = obj3.useCallback((dependencyMap, gameId) => {
    try {
      const obj = { type: "add_game", gameId };
      trackAction(dependencyMap, obj, "button");
    } catch (err) {
    }
  }, items8);
  const items9 = [callback2, callback4, callback5, callback3, tmp.announcementAction, trackAction];
  const items10 = [youBarTotalHeight];
  const callback6 = obj3.useCallback((item) => {
    let obj5;
    let obj9;
    item = item.item;
    announcement = undefined;
    let obj3;
    if ("announcement" in item) {
      announcement = item.announcement;
      obj3 = { guildId: null, name: null };
      ({ guildId: obj2.guildId, title: obj2.name } = announcement);
      const obj4 = {
        announcement,
        onProfileOpen() {
            return callback3(item, obj3);
          },
        onExpand() {
            try {
              const obj = { type: "expand_announcement", guildId: announcement.guildId };
              trackAction(item, obj, "button");
            } catch (err) {
            }
          },
        action: str2(announcementSlot, obj5)
      };
      obj5 = { style: item.announcementAction, children: str2(closure_0(waterwheelsActions[15]).ServerActionButton, obj9) };
      obj9 = {
        server: obj3,
        onAction(arg0, arg1) {
            return callback2(item, arg0, arg1);
          }
      };
      const tmp11 = youBarTotalHeight(waterwheelsActions[26]);
      return str2(tmp11, obj4, item.key);
    } else {
      let obj = { entry: item, onAction: callback2, onGameAdded: callback5, onProfileOpen: callback3, onConnectionOpen: callback4 };
      return str2(youBarTotalHeight(waterwheelsActions[15]), obj);
    }
  }, items9);
  const memo1 = obj3.useMemo(() => {
    const obj = { contentContainer: obj2, scrollIndicator: { bottom: youBarTotalHeight } };
    return obj;
  }, items10);
  const items11 = [str2(tmp11(tmp3[27]), { status }), ];
  let obj4 = {
    style: tmp.feed,
    onLayout(nativeEvent) {
      constants.current = nativeEvent.nativeEvent.layout.height;
      callback1();
    },
    children: tmp39(FlashList, obj5, str2)
  };
  let tmp41 = memo;
  FlashList = tmp2(tmp3[28]).FlashList;
  const tmp38 = closure_17;
  if (!tmp15) {
    tmp41 = ref;
  }
  obj5 = {
    data: tmp41,
    refreshControl: tmp39(entries, obj6),
    renderItem: callback6,
    keyExtractor: callback5,
    getItemType,
    ListHeaderComponent: tmp37(tmp40, obj8, combined),
    ListEmptyComponent: tmp39Result2,
    contentContainerStyle: null,
    scrollIndicatorInsets: null,
    onScrollBeginDrag() {
      ref.current = true;
      trackScroll();
    },
    onScrollEndDrag() {
      ref.current = false;
    },
    onScroll(nativeEvent) {
      if (closure_17.current.listKey === str2) {
        tmp.current.scrollY = nativeEvent.nativeEvent.contentOffset.y;
        callback1();
      }
      if (ref.current) {
        trackScroll();
      }
    },
    viewabilityConfigCallbackPairs,
    accessibilityLabel: intl.string(tmp11(tmp3[32])["EZRv/H"])
  };
  obj6 = { refreshing: tmp7, onRefresh: callback, tintColor: tmp.refreshSpinner.color };
  obj8 = {
    onLayout(nativeEvent) {
      if (closure_17.current.headerKey === combined) {
        const layout = nativeEvent.nativeEvent.layout;
        tmp.current.slotY = layout.y + layout.height;
        callback1();
      }
    },
    children: items12
  };
  items12 = [tmp39(tmp11(tmp3[29]), {}), ];
  let tmp39Result = null;
  if (tmp24) {
    let obj9 = { visible, visibilityInitialized, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    tmp39Result = tmp39(tmp2(tmp3[30]).WaterwheelsDiscoverRefreshError, obj9);
  }
  items12[1] = tmp39Result;
  tmp39Result2 = null;
  if ("cards" !== status) {
    const obj10 = { status, visible, visibilityInitialized, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    tmp39Result2 = tmp39(tmp11(tmp3[30]), obj10);
  }
  const obj11 = { children: items11 };
  ({ contentContainer: obj7.contentContainerStyle, scrollIndicator: obj7.scrollIndicatorInsets } = memo1);
  intl = tmp2(tmp3[31]).intl;
  items11[1] = str2(announcementSlot, obj4);
  return combined(tmp38, obj11);
}
function WaterwheelsDiscoverErrorFallback(onRetry) {
  let initialized;
  let visible;
  onRetry = onRetry.onRetry;
  const obj = useWaterwheelsDiscoverAnalytics;
  const waterwheelsDiscoverVisibility = obj.useWaterwheelsDiscoverVisibility();
  ({ visible, initialized } = waterwheelsDiscoverVisibility);
  return closure_15(WaterwheelsDiscoverStatusDefault, { status: "error", visible, visibilityInitialized, onRetry });
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ RefreshControl: metroRequire, View: metroImportDefault } = react_native);
({ JoinGuildSources: map1, UserSettingsSections: closure_14 } = Constants);
({ jsx: closure_15, jsxs: closure_16, Fragment: closure_17 } = Fragment);
const WaterwheelsDiscoverPanel_str = "WaterwheelsDiscoverPanel";
let closure_19 = [];
const PX_40 = nativeDefault.space.PX_40;
let c21 = 0;
let createStyles = createStyles_mod;
let obj = { content: { flex: 1 }, feed: { flex: 1 }, announcementAction: obj2, refreshSpinner: obj3 };
obj2 = { minWidth: nativeDefault.space.PX_64, minHeight: nativeDefault.space.PX_40, justifyContent: "center" };
createStyles = createStyles.createStyles;
obj3 = { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
let closure_22 = createStyles(obj);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx");

export default function WaterwheelsDiscoverPanel(style) {
  let ErrorBoundary;
  let id;
  let obj5;
  let obj6;
  let tmp7Result;
  let waterwheelsDiscoverEnabled;
  style = style.style;
  let tmp = closure_22();
  let obj = waterwheelsDiscoverEnabled(9072);
  waterwheelsDiscoverEnabled = obj.useWaterwheelsDiscoverEnabled(WaterwheelsDiscoverPanel_str);
  const items = [AuthenticationStore, UserStore, ApexExperimentStore];
  const obj2 = waterwheelsDiscoverEnabled(504);
  const stateFromStoresObject = obj2.useStateFromStoresObject(items, () => {
    let hasLoadedResult;
    currentUser = currentUser.getCurrentUser();
    const obj = { userId: id.getId(), gateReady: hasLoadedResult };
    hasLoadedResult = null != currentUser && ApexExperimentStore.hasLoaded(currentUser.id);
    return obj;
  });
  const gateReady = stateFromStoresObject.gateReady;
  const items1 = [waterwheelsDiscoverEnabled, gateReady];
  const userId = stateFromStoresObject.userId;
  const effect = react.useEffect(() => {
    const tmp = gateReady && !waterwheelsDiscoverEnabled;
    if (tmp) {
      const obj = WaterwheelsDiscoverNavigation;
      const result = obj.leaveWaterwheelsDiscover();
    }
  }, items1);
  const obj3 = { style, children: tmp7Result };
  tmp7Result = null;
  const tmp8 = gateReady(18457);
  if (waterwheelsDiscoverEnabled) {
    const obj4 = { style: tmp.content, children: closure_15(ErrorBoundary, obj5, userId) };
    obj5 = {
      onReset: waterwheelsDiscoverEnabled(18715).retryWaterwheelsDiscover,
      onError(arg0) {
          const obj = gateReady(dependencyMap[38]);
          return obj.captureException(arg0, { tags: { feature: "waterwheels_discover" } });
        },
      fallbackRender(onRetry) {
          const obj = { onRetry: onRetry.resetErrorBoundary };
          return closure_1_15(WaterwheelsDiscoverErrorFallback, obj);
        },
      children: closure_15(WaterwheelsDiscoverFeed, obj6)
    };
    ErrorBoundary = tmp2(12284).ErrorBoundary;
    obj6 = { enabled: waterwheelsDiscoverEnabled };
    tmp7Result = tmp7(closure_7, obj4);
  }
  return closure_15(tmp8, obj3);
};
