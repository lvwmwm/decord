// Module ID: 18308
// Function ID: 18309
// Name: WaterwheelsDiscoverPanel
// Dependencies: [5, 32, 19, 17, 1248, 502, 1389, 8950, 1071, 21, 5218, 575, 16990, 18309, 8949, 18313, 18321, 8952, 5645, 18324, 18329, 8233, 18341, 18319, 7594, 18684, 18685, 1113, 2712, 8947, 504, 18347, 18078, 18340, 1244, 2]
// Exports: default

// Module 18308 (WaterwheelsDiscoverPanel)
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import openUserSettings from "openUserSettings" /* 8233 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8952 */;
import WaterwheelsDiscoverCardDefault from "WaterwheelsDiscoverCard" /* 18329 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 18347 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1389 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8950 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let c4, closure_2, closure_4, currentUser, dependencyMap, disposeResult, sum;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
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
  let closure_3;
  let entries;
  let intl;
  let items7;
  let obj6;
  let obj7;
  let retry;
  let snapshot;
  let status;
  let str3;
  let tmp25Result2;
  let tmp2Result2;
  let tmp7;
  let viewabilityConfigCallbackPairs;
  let visible;
  enabled = enabled.enabled;
  let youBarTotalHeight;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  let trackAction;
  c6 = undefined;
  let ref;
  let callback1;
  let callback2;
  let callback3;
  let callback4;
  let tmp = closure_20();
  const tmp2 = youBarTotalHeight;
  const tmp3 = dependencyMap;
  let obj = youBarTotalHeight(16990);
  youBarTotalHeight = obj.useYouBarTotalHeight();
  let obj2 = youBarTotalHeight(18309);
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
  const callback = trackAction.useCallback(_asyncToGenerator(async (arg0, value) => {
    let tmp;
    let v1;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      const flag = true;
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c3;
        try {
          c4 = 2;
          if (0 === waterwheelsActions) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_0 = tmp;
              if (!ref.current) {
                if (!pickerOpen.isPickerOpen()) {
                  ref.current = true;
                  c2(true);
                  const obj2 = waterwheelsActions(closure_2[14]);
                  if (obj2.hasDiscoverRequestInFlight()) {
                    const tmp23Result = waterwheelsActions(closure_2[14]);
                    ref.current = tmp23Result.subscribeDiscoverRequests(() => {
                      const obj = c1(_undefined[14]);
                      if (!obj.hasDiscoverRequestInFlight()) {
                        const current = ref.current;
                        const tmp = ref;
                        if (current != null) {
                          current();
                        }
                        tmp.current = null;
                        closure_1_3.current = false;
                        closure_1_2(false);
                      }
                    });
                  } else {
                    c3 = 1;
                    const tmp23Result2 = waterwheelsActions(closure_2[14]);
                    waterwheelsActions = 2;
                    c4 = 1;
                    const obj5 = { value: tmp23Result2.fetchDehydrated({ forceRefresh: true, isDiscoverPullRefresh: true }), done: false };
                    return obj5;
                  }
                }
              }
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
            let obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            closure_128_3.current = false;
            closure_128_2(false);
          }
          c4 = 3;
          return { value: "JSON", done: null };
        } catch (tmp26) {
          closure_2 = tmp26;
          if (0 === c3) {
            c4 = 3;
            throw tmp26;
          } else {
            waterwheelsActions = 1;
          }
        }
      }
    }
  }), []);
  let tmp12 = waterwheelsActions(18313)(enabled);
  ({ snapshot, entries, status, retry } = tmp12);
  let tmp14 = null;
  const tmp13 = waterwheelsActions(18321);
  const tmp9 = _asyncToGenerator;
  if (snapshot.hasSnapshot) {
    let str = snapshot.loadId;
    if (str == null) {
      str = "none";
    }
    tmp14 = str;
  }
  const tmp13Result = tmp13(tmp14, entries);
  trackAction = tmp13Result.trackAction;
  ({ trackScroll: c6, visible, viewabilityConfigCallbackPairs } = tmp13Result);
  ref = obj3.useRef(false);
  const tmp2Result = tmp2(18313);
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
          return { value: "JSON", done: null };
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
            return { value: "JSON", done: null };
          }
          c6 = 3;
          disposeResult = closure_1.type;
          if (disposeResult === closure_0(_undefined[17]).WaterwheelsActionType.OPEN_GAME) {
            const obj6 = closure_0(_undefined[13]);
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
    const tmp5 = youBarTotalHeight(c2[18]);
    const showActionSheet = tmp5.showActionSheet;
    const obj2 = { key: text, content: closure_1_14(tmp6, obj3) };
    obj3 = { guildId: guildId.guildId, guildName: guildId.name, footerAction: closure_1_14(youBarTotalHeight(c2[20]).ServerActionButton, obj4) };
    obj4 = {
      server: guildId,
      variant: "primary",
      fullWidth: true,
      onAction: function handleSheetAction(type, arg1) {
        if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD) {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(waterwheelsActions);
        }
        callback1(dependencyMap, type, arg1);
      }
    };
    tmp6 = waterwheelsActions(c2[19]);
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
    const obj3 = { screen: map1.CONNECTIONS };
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
    return gesture(WaterwheelsDiscoverCardDefault, obj);
  }, items4);
  const memo = obj3.useMemo(() => {
    const obj = { contentContainer: obj2, scrollIndicator: { bottom: youBarTotalHeight } };
    return obj;
  }, items5);
  let obj4 = { status: tmp2Result2.getWaterwheelsDiscoverFeedStatus(snapshot, entries.length) };
  const tmp11Result = waterwheelsActions(18341);
  tmp2Result2 = tmp2(18319);
  const items6 = [closure_14(tmp11Result, obj4), ];
  let obj5 = { style: tmp.feed, children: tmp25(FlashList, obj6, str3) };
  const tmp28 = "cards" === status;
  let tmp29 = entries;
  FlashList = tmp2(7594).FlashList;
  const tmp27 = ref;
  if (!tmp28) {
    tmp29 = closure_18;
  }
  obj6 = {
    data: tmp29,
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
    accessibilityLabel: intl.string(tmp11(2712)["EZRv/H"])
  };
  obj7 = { refreshing: tmp7, onRefresh: callback, tintColor: tmp.refreshSpinner.color };
  items7 = [tmp25(tmp11(18684), {}), ];
  let tmp25Result = null;
  if (tmp28) {
    tmp25Result = null;
    if ("error" === snapshot.status) {
      const obj9 = { onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
      tmp25Result = tmp25(tmp2(18685).WaterwheelsDiscoverRefreshError, obj9);
    }
  }
  items7[1] = tmp25Result;
  tmp25Result2 = null;
  if ("cards" !== status) {
    const obj10 = { status, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    tmp25Result2 = tmp25(tmp11(18685), obj10);
  }
  ({ contentContainer: obj8.contentContainerStyle, scrollIndicator: obj8.scrollIndicatorInsets } = memo);
  intl = tmp2(1113).intl;
  str3 = "status";
  if (tmp28) {
    let loadId = snapshot.loadId;
    if (loadId == null) {
      loadId = WaterwheelsDiscoverPanel_str;
    }
    const _HermesInternal = HermesInternal;
    str3 = "cards:" + loadId;
  }
  const obj11 = { children: items6 };
  items6[1] = closure_14(tmp27, obj5);
  return closure_16(closure_15, obj11);
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
({ RefreshControl: metroRequire, View: metroImportDefault } = react_native);
({ JoinGuildSources: closure_12, UserSettingsSections: map1 } = Constants);
({ jsx: closure_14, Fragment: closure_15, jsxs: closure_16 } = Fragment);
const WaterwheelsDiscoverPanel_str = "WaterwheelsDiscoverPanel";
let closure_18 = [];
let c19 = 0;
let obj = { content: { flex: 1 }, feed: { flex: 1 }, refreshSpinner: obj2 };
obj2 = { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
let closure_20 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx");

export default function WaterwheelsDiscoverPanel(style) {
  let ErrorBoundary;
  let id;
  let obj5;
  let obj6;
  let tmp7Result;
  let waterwheelsDiscoverEnabled;
  style = style.style;
  let tmp = closure_20();
  let obj = waterwheelsDiscoverEnabled(8947);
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
  const tmp8 = gateReady(18078);
  if (waterwheelsDiscoverEnabled) {
    const obj4 = { style: tmp.content, children: closure_14(ErrorBoundary, obj5, userId) };
    obj5 = {
      onReset: waterwheelsDiscoverEnabled(18313).retryWaterwheelsDiscover,
      onError(arg0) {
          const obj = gateReady(dependencyMap[34]);
          return obj.captureException(arg0, { tags: { feature: "waterwheels_discover" } });
        },
      fallbackRender(onRetry) {
          return closure_1_14(gateReady(dependencyMap[26]), { status: "error", onRetry: onRetry.resetErrorBoundary });
        },
      children: closure_14(WaterwheelsDiscoverFeed, obj6)
    };
    ErrorBoundary = tmp2(18340).ErrorBoundary;
    obj6 = { enabled: waterwheelsDiscoverEnabled };
    tmp7Result = tmp7(closure_7, obj4);
  }
  return closure_14(tmp8, obj3);
};
