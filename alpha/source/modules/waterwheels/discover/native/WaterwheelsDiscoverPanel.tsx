// Module ID: 18539
// Function ID: 18540
// Name: WaterwheelsDiscoverPanel
// Dependencies: [5, 32, 19, 17, 1248, 8981, 502, 1389, 8994, 1071, 21, 5242, 575, 17210, 18540, 8993, 18544, 18552, 8996, 5671, 18555, 18560, 8268, 18573, 7626, 18599, 18600, 1113, 2689, 8991, 504, 18579, 18307, 12135, 1244, 2]
// Exports: default

// Module 18539 (WaterwheelsDiscoverPanel)
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import openUserSettings from "openUserSettings" /* 8268 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8996 */;
import useWaterwheelsDiscoverAnalytics from "useWaterwheelsDiscoverAnalytics" /* 18552 */;
import WaterwheelsDiscoverCardDefault from "WaterwheelsDiscoverCard" /* 18560 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 18579 */;
import WaterwheelsDiscoverStatusDefault from "WaterwheelsDiscoverStatus" /* 18600 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import ICYMIStore from "ICYMIStore" /* 8981 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1389 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8994 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c1, c4, closure_2, closure_4, currentUser, dependencyMap, disposeResult, sum;

let closure_14;
let closure_15;
let closure_16;
let closure_17;
let map1;
let metroImportDefault;
let metroRequire;
let obj2;
function keyExtractor(key) {
  return key.key;
}
function getItemType(card) {
  let str;
  if ("post" !== card.card.layout.type) {
    str = card.card.layout.type;
  } else {
    str = "connection_post";
  }
  return str;
}
function WaterwheelsDiscoverFeed(enabled) {
  let FlashList;
  let _undefined;
  let _undefined2;
  let c2;
  let c6;
  let entries;
  let intl;
  let items7;
  let obj5;
  let obj7;
  let retry;
  let snapshot;
  let status;
  let str3;
  let tmp25Result2;
  let tmp7;
  let trackAction;
  let viewabilityConfigCallbackPairs;
  let visibilityInitialized;
  let visible;
  enabled = enabled.enabled;
  let youBarTotalHeight;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  trackAction = undefined;
  c6 = undefined;
  let ref;
  let callback1;
  let callback2;
  let callback3;
  let callback4;
  const tmp = closure_21();
  const tmp2 = youBarTotalHeight;
  const tmp3 = dependencyMap;
  let obj = youBarTotalHeight(17210);
  youBarTotalHeight = obj.useYouBarTotalHeight();
  let obj2 = youBarTotalHeight(18540);
  let waterwheelsActions = obj2.useWaterwheelsActions();
  let obj3 = trackAction;
  let tmp6 = _slicedToArray(trackAction.useState(false), 2);
  [tmp7, c2] = tmp6;
  _asyncToGenerator = trackAction.useRef(false);
  _slicedToArray = trackAction.useRef(null);
  const effect = trackAction.useEffect(() => () => {
    const current = ref.current;
    let currentResult;
    if (current != null) {
      currentResult = current();
    }
    return currentResult;
  }, []);
  let tmp9 = _asyncToGenerator;
  let tmp11 = waterwheelsActions;
  const callback = trackAction.useCallback(_asyncToGenerator(async function(arg0, value) {
    let discoverSnapshot;
    let tmp27Result4;
    let v1;
    if (c4 === 2) {
      c4 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      const str2 = "error";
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
          const tmp4 = waterwheelsActions;
          if (0 === waterwheelsActions) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_0 = tmp;
              if (!ref.current) {
                if (!pickerOpen.isPickerOpen()) {
                  ref.current = true;
                  const tmp26 = c2(true);
                  const tmp27 = waterwheelsActions;
                  const tmp28 = closure_2;
                  let obj3 = waterwheelsActions(closure_2[15]);
                  if (obj3.hasDiscoverRequestInFlight()) {
                    const tmp27Result = tmp27(tmp28[15]);
                    ref.current = tmp27Result.subscribeDiscoverRequests(ref(async (arg0, value) => {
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
                        let c3;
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
                              const obj7 = c1(closure_2[15]);
                              if (!obj7.hasDiscoverRequestInFlight()) {
                                const current = ref.current;
                                const tmp11 = ref;
                                if (current != null) {
                                  current();
                                }
                                tmp11.current = null;
                                c3 = 1;
                                const tmp30Result = c1(closure_2[15]);
                                const result = tmp30Result.hasDiscoverJoinSinceLoad() && "error" !== discoverSnapshot.getDiscoverSnapshot().status;
                                if (result) {
                                  const tmp30Result2 = c1(closure_2[15]);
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
                            closure_128_3.current = false;
                            closure_128_2(false);
                            throw closure_2;
                          } else if (arg0 === 1) {
                            c4 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c3 = 0;
                            closure_128_3.current = false;
                            closure_128_2(false);
                            c4 = 3;
                            const obj = { value, done: true };
                            return obj;
                          }
                          c3 = 0;
                          closure_128_3.current = false;
                          closure_128_2(false);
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
                    ref = 1;
                    discoverSnapshot = discoverSnapshot.getDiscoverSnapshot();
                    if ("success" === discoverSnapshot.status) {
                      const tmp27Result3 = tmp27(tmp28[15]);
                      if (tmp27Result3.shouldSkipDiscoverPullRefresh()) {
                        const self = this;
                        const self2 = this;
                        const promise = new Promise((arg0) => setTimeout(arg0, 400));
                        waterwheelsActions = 3;
                        c4 = 1;
                        const obj5 = { value: promise, done: false };
                        return obj5;
                      }
                    }
                    const obj6 = { isDiscoverPullRefresh: true, forceRefresh: "error" === discoverSnapshot.status };
                    waterwheelsActions = 2;
                    c4 = 1;
                    let obj7 = { value: tmp27Result4.fetchDehydrated(obj6), done: false };
                    tmp27Result4 = tmp27(tmp28[15]);
                    return obj7;
                  }
                }
              }
            }
          } else if (1 === tmp4) {
            const tmp19 = closure_2;
            ref = 0;
            closure_128_3.current = false;
            const tmp22 = closure_128_2(false);
            throw closure_2;
          } else {
            if (2 === tmp4) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref = 0;
                closure_128_3.current = false;
                const tmp16 = closure_128_2(false);
                c4 = 3;
                const obj8 = { value, done: true };
                return obj8;
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              closure_128_3.current = false;
              const tmp8 = closure_128_2(false);
              c4 = 3;
              let obj = { value, done: true };
              return obj;
            }
            ref = 0;
            closure_128_3.current = false;
            let tmp11 = closure_128_2;
            closure_128_2(false);
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp35) {
          closure_2 = tmp35;
          if (0 === ref) {
            c4 = 3;
            throw tmp35;
          } else {
            waterwheelsActions = 1;
          }
        }
      }
    }
  }), []);
  let tmp12 = waterwheelsActions(18544)(enabled);
  ({ snapshot, entries, status, retry } = tmp12);
  let tmp14 = null;
  const tmp13 = waterwheelsActions(18552);
  if (snapshot.hasSnapshot) {
    let str = snapshot.loadId;
    if (str == null) {
      str = "none";
    }
    tmp14 = str;
  }
  const tmp13Result = tmp13(tmp14, entries);
  ({ visible, visibilityInitialized, trackAction } = tmp13Result);
  ({ trackScroll: c6, viewabilityConfigCallbackPairs } = tmp13Result);
  ref = obj3.useRef(false);
  const tmp2Result = tmp2(18544);
  const waterwheelsDiscoverInitialRequest = tmp2Result.useWaterwheelsDiscoverInitialRequest(enabled, visible, snapshot);
  const useCallback = obj3.useCallback;
  let closure_0 = tmp9((arg0, arg1, arg2) => {
    let closure_5;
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
              onJoinSettled = tmp28(closure_0, closure_1, onJoinSettled);
              c6 = 0;
            }
          } else if (1 === c7) {
            c6 = 0;
          } else if (2 === c7) {
            c6 = 0;
            const obj3 = onJoinSettled;
            const tmp12 = tmp28;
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
          if (disposeResult === closure_0(_undefined[18]).WaterwheelsActionType.OPEN_GAME) {
            const obj6 = closure_0(_undefined[14]);
            disposeResult = obj6.openWaterwheelsGame(closure_1.value.game_id, { hideClaim: true, hideLinks: true });
            c7 = 4;
            c8 = 1;
            return { value: disposeResult, done: false };
          } else {
            disposeResult = undefined;
            const tmp41 = closure_1;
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
  const items = [waterwheelsActions, trackAction];
  callback1 = useCallback(function() {
    return closure_0(...arguments);
  }, items);
  const items1 = [callback1, trackAction];
  callback2 = obj3.useCallback((dependencyMap, guildId) => {
    let obj3;
    let obj4;
    let tmp6;
    let closure_0 = dependencyMap;
    try {
      let obj = { type: "guild_profile", guildId: guildId.guildId };
      trackAction(dependencyMap, obj, "identity");
    } catch (err) {
    }
    sum = sum + 1;
    const text = `WaterwheelsDiscoverProfile:${tmp3}`;
    waterwheelsActions = text;
    const tmp5 = youBarTotalHeight(c2[19]);
    const showActionSheet = tmp5.showActionSheet;
    const obj2 = { key: text, content: closure_1_15(tmp6, obj3) };
    obj3 = { guildId: guildId.guildId, guildName: guildId.name, footerAction: closure_1_15(youBarTotalHeight(c2[21]).ServerActionButton, obj4) };
    obj4 = {
      server: guildId,
      fullWidth: true,
      onAction: function handleSheetAction(type, arg1) {
        if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD) {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(waterwheelsActions);
        }
        callback1(dependencyMap, type, arg1);
      }
    };
    tmp6 = waterwheelsActions(c2[20]);
    showActionSheet(obj2);
  }, items1);
  const items2 = [trackAction];
  callback3 = obj3.useCallback((dependencyMap, provider) => {
    try {
      const obj = { type: "connection_settings", provider };
      trackAction(dependencyMap, obj, "button");
    } catch (err) {
    }
    const obj2 = openUserSettings;
    const obj3 = { screen: constants.CONNECTIONS };
    obj2.openUserSettings(obj3);
  }, items2);
  const items3 = [trackAction];
  callback4 = obj3.useCallback((dependencyMap, gameId) => {
    try {
      const obj = { type: "add_game", gameId };
      trackAction(dependencyMap, obj, "button");
    } catch (err) {
    }
  }, items3);
  const items4 = [callback1, callback3, callback4, callback2];
  const items5 = [youBarTotalHeight];
  const callback5 = obj3.useCallback((entry) => {
    const obj = { entry: entry.item, onAction: callback1, onGameAdded: callback4, onProfileOpen: callback2, onConnectionOpen: callback3 };
    return closure_15(WaterwheelsDiscoverCardDefault, obj);
  }, items4);
  const memo = obj3.useMemo(() => {
    const obj = { contentContainer: obj2, scrollIndicator: { bottom: youBarTotalHeight } };
    return obj;
  }, items5);
  let tmp23 = closure_17;
  let tmp24 = closure_16;
  let tmp25 = closure_15;
  const items6 = [closure_15(tmp11(18573), { status }), ];
  let obj4 = { style: tmp.feed, children: tmp25(FlashList, obj5, str3) };
  let tmp26 = ref;
  let tmp27 = "cards" === status;
  let tmp28 = entries;
  FlashList = tmp2(7626).FlashList;
  if (!tmp27) {
    tmp28 = closure_19;
  }
  obj5 = {
    data: tmp28,
    refreshControl: tmp25(c6, obj7),
    renderItem: callback5,
    keyExtractor,
    getItemType,
    ListHeaderComponent: tmp23(tmp24, { children: items7 }),
    ListEmptyComponent: tmp25Result2,
    contentContainerStyle: null,
    scrollIndicatorInsets: null,
    onScrollBeginDrag() {
      ref.current = true;
      _undefined2();
    },
    onScrollEndDrag() {
      ref.current = false;
    },
    onScroll() {
      if (ref.current) {
        _undefined2();
      }
    },
    viewabilityConfigCallbackPairs,
    accessibilityLabel: intl.string(tmp11(2689)["EZRv/H"])
  };
  obj7 = { refreshing: tmp7, onRefresh: callback, tintColor: tmp.refreshSpinner.color };
  items7 = [tmp25(tmp11(18599), {}), ];
  let tmp25Result = null;
  if (tmp27) {
    let str2 = "error";
    tmp25Result = null;
    if ("error" === snapshot.status) {
      let obj8 = { visible, visibilityInitialized, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
      tmp25Result = tmp25(tmp2(18600).WaterwheelsDiscoverRefreshError, obj8);
    }
  }
  items7[1] = tmp25Result;
  tmp25Result2 = null;
  if ("cards" !== status) {
    const obj9 = { status, visible, visibilityInitialized, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    tmp25Result2 = tmp25(tmp11(18600), obj9);
  }
  ({ contentContainer: obj6.contentContainerStyle, scrollIndicator: obj6.scrollIndicatorInsets } = memo);
  intl = tmp2(1113).intl;
  str3 = "status";
  if (tmp27) {
    let loadId = snapshot.loadId;
    if (loadId == null) {
      loadId = WaterwheelsDiscoverPanel_str;
    }
    const _HermesInternal = HermesInternal;
    str3 = "cards:" + loadId;
  }
  const obj10 = { children: items6 };
  items6[1] = tmp25(tmp26, obj4);
  return tmp23(tmp24, obj10);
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
({ RefreshControl: metroRequire, View: metroImportDefault } = react_native);
({ JoinGuildSources: map1, UserSettingsSections: closure_14 } = Constants);
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = Fragment);
const WaterwheelsDiscoverPanel_str = "WaterwheelsDiscoverPanel";
let closure_19 = [];
let c20 = 0;
let obj = { content: { flex: 1 }, feed: { flex: 1 }, refreshSpinner: obj2 };
obj2 = { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
let closure_21 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx");

export default function WaterwheelsDiscoverPanel(style) {
  let ErrorBoundary;
  let id;
  let obj5;
  let obj6;
  let tmp7Result;
  let waterwheelsDiscoverEnabled;
  style = style.style;
  let tmp = closure_21();
  let obj = waterwheelsDiscoverEnabled(8991);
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
  const tmp8 = gateReady(18307);
  if (waterwheelsDiscoverEnabled) {
    const obj4 = { style: tmp.content, children: closure_15(ErrorBoundary, obj5, userId) };
    obj5 = {
      onReset: waterwheelsDiscoverEnabled(18544).retryWaterwheelsDiscover,
      onError(arg0) {
          const obj = gateReady(dependencyMap[34]);
          return obj.captureException(arg0, { tags: { feature: "waterwheels_discover" } });
        },
      fallbackRender(onRetry) {
          const obj = { onRetry: onRetry.resetErrorBoundary };
          return closure_1_15(WaterwheelsDiscoverErrorFallback, obj);
        },
      children: closure_15(WaterwheelsDiscoverFeed, obj6)
    };
    ErrorBoundary = tmp2(12135).ErrorBoundary;
    obj6 = { enabled: waterwheelsDiscoverEnabled };
    tmp7Result = tmp7(closure_7, obj4);
  }
  return closure_15(tmp8, obj3);
};
