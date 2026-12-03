// Module ID: 18245
// Function ID: 18246
// Name: WaterwheelsDiscoverPanel
// Dependencies: [5, 32, 19, 17, 1247, 502, 1388, 1071, 21, 5154, 575, 16924, 18246, 18249, 18256, 8895, 5581, 18259, 18264, 8168, 18274, 7529, 1112, 2711, 8884, 504, 18276, 18015, 18278, 2]
// Exports: default

// Module 18245 (WaterwheelsDiscoverPanel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import openUserSettings from "openUserSettings" /* 8168 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8895 */;
import WaterwheelsDiscoverCardDefault from "WaterwheelsDiscoverCard" /* 18264 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 18276 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1247 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1388 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let c7, c8, closure_2, closure_5, currentUser, dependencyMap, first, set, sum;

let closure_12;
let obj2;
let unpackModuleId;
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
function RowSeparator() {
  const obj = { style: closure_15().separator };
  return unpackModuleId(View, obj);
}
function WaterwheelsDiscoverFeed(enabled) {
  let FlashList;
  let entries;
  let intl;
  let items5;
  let loadId;
  let obj5;
  let obj6;
  let obj7;
  let retry;
  let snapshot;
  let status;
  let tmp18Result;
  let viewabilityConfigCallbackPairs;
  let visible;
  enabled = enabled.enabled;
  let youBarTotalHeight;
  dependencyMap = undefined;
  let trackAction;
  let callback1;
  let tmp = closure_15();
  const tmp2 = youBarTotalHeight;
  const tmp3 = dependencyMap;
  let obj = youBarTotalHeight(16924);
  youBarTotalHeight = obj.useYouBarTotalHeight();
  let tmp5 = trackAction(callback1.useState(() => {
    set = new Set();
    return set;
  }), 2);
  const extraData = tmp5[0];
  dependencyMap = tmp5[1];
  const callback = callback1.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let tmp = closure_2((items) => {
      set = new Set(items);
      const tmp = closure_1;
      if (tmp) {
        set.add(closure_0);
      } else {
        set.delete(closure_0);
      }
      return set;
    });
  }, []);
  let obj2 = youBarTotalHeight(18246);
  const waterwheelsActions = obj2.useWaterwheelsActions(callback);
  ({ snapshot, entries, status, retry } = extraData(18249)(enabled));
  const tmp10 = extraData(18249)(enabled);
  const tmp11 = extraData(18256)(snapshot.loadId, entries);
  trackAction = tmp11.trackAction;
  ({ visible, viewabilityConfigCallbackPairs } = tmp11);
  let obj3 = youBarTotalHeight(18249);
  const waterwheelsDiscoverInitialRequest = obj3.useWaterwheelsDiscoverInitialRequest(enabled, visible, snapshot);
  const useCallback = callback1.useCallback;
  let closure_0 = waterwheelsActions(function*(arg0, value, arg2) {
    let closure_4;
    closure_0 = arg0;
    let closure_1 = value;
    closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c6;
      try {
        let disposeResult;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_0 = closure_1;
            closure_1 = undefined;
            closure_1 = tmp(closure_0, closure_1, closure_2);
            c6 = 0;
          }
        } else if (1 === c7) {
          c6 = 0;
        } else if (2 === c7) {
          c6 = 0;
          const obj3 = closure_1;
          const tmp12 = closure_5;
          if (closure_1 != null) {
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
                disposeResult = closure_1;
                if (closure_1 != null) {
                  disposeResult.dispose();
                }
                c8 = 3;
                const obj5 = { value, done: true };
                return obj5;
              }
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              disposeResult = closure_1;
              if (closure_1 != null) {
                disposeResult.dispose();
              }
              c8 = 3;
              const obj = { value, done: true };
              return obj;
            }
            c6 = 2;
          }
          c6 = 0;
          disposeResult = closure_1;
          if (closure_1 != null) {
            disposeResult.dispose();
          }
          c8 = 3;
          return { value: "JSON", done: null };
        }
        c6 = 3;
        disposeResult = closure_0.type;
        if (disposeResult === closure_0(closure_2_2[15]).WaterwheelsActionType.OPEN_GAME) {
          disposeResult = undefined;
          const openWaterwheelsGame = closure_0(closure_2_2[12]).openWaterwheelsGame;
          const game_id = closure_0.value.game_id;
          const tmp27 = closure_0(closure_2_2[12]);
          if (closure_1 != null) {
            disposeResult = closure_1.onJoinSettled;
          }
          disposeResult = openWaterwheelsGame(game_id, disposeResult, { hideClaim: true, hideLinks: true });
          c7 = 4;
          c8 = 1;
          const obj6 = { value: disposeResult, done: false };
          return obj6;
        } else {
          disposeResult = closure_0;
          let onJoinSettled;
          const tmp21 = disposeResult;
          if (closure_1 != null) {
            onJoinSettled = closure_1.onJoinSettled;
          }
          disposeResult = tmp21(disposeResult, onJoinSettled);
          c7 = 5;
          c8 = 1;
          const obj7 = { value: disposeResult, done: false };
          return obj7;
        }
      } catch (tmp29) {
        closure_5 = tmp29;
        if (0 === c6) {
          c8 = 3;
          throw tmp29;
        } else if (1 === c6) {
          c7 = 1;
        } else if (2 === c6) {
          c7 = 2;
        } else {
          c7 = 3;
        }
      }
    }
  });
  const items = [waterwheelsActions, trackAction];
  callback1 = useCallback(function() {
    return closure_0(...arguments);
  }, items);
  const items1 = [callback1, trackAction];
  const callback2 = callback1.useCallback((dependencyMap, guildId) => {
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
    first = text;
    const tmp5 = youBarTotalHeight(closure_2[16]);
    const showActionSheet = tmp5.showActionSheet;
    const obj2 = { key: text, content: closure_1_11(tmp6, obj3) };
    obj3 = { guildId: guildId.guildId, guildName: guildId.name, footerAction: closure_1_11(youBarTotalHeight(closure_2[18]).ServerActionButton, obj4) };
    obj4 = {
      server: guildId,
      variant: "primary",
      fullWidth: true,
      onAction: function handleSheetAction(type, arg1) {
        if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD) {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(first);
        }
        callback1(dependencyMap, type, arg1);
      }
    };
    tmp6 = first(closure_2[17]);
    showActionSheet(obj2);
  }, items1);
  const items2 = [trackAction];
  const callback3 = callback1.useCallback((dependencyMap, provider) => {
    try {
      const obj = { type: "connection_settings", provider };
      trackAction(dependencyMap, obj, "button");
    } catch (err) {
    }
    const obj2 = openUserSettings;
    const obj3 = { screen: UserSettingsSections.CONNECTIONS };
    obj2.openUserSettings(obj3);
  }, items2);
  const items3 = [callback1, callback3, callback2, extraData];
  const items4 = [youBarTotalHeight];
  const callback4 = callback1.useCallback((entry) => {
    const obj = { entry: entry.item, joiningGuildIds, onAction: callback1, onProfileOpen: callback2, onConnectionOpen: callback3 };
    return unpackModuleId(WaterwheelsDiscoverCardDefault, obj);
  }, items3);
  const memo = callback1.useMemo(() => {
    const obj = { contentContainer: obj2, scrollIndicator: { bottom: youBarTotalHeight } };
    return obj;
  }, items4);
  const tmp19 = callback2;
  if ("cards" !== status) {
    let obj4 = { style: items5, children: tmp18(extraData(18274), obj5) };
    items5 = [tmp.feed, memo.contentContainer];
    obj5 = { status, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    obj6 = obj4;
  } else {
    obj6 = { style: tmp.feed, children: tmp18(FlashList, obj7, loadId) };
    obj7 = { data: entries, extraData, renderItem: callback4, keyExtractor, getItemType, ItemSeparatorComponent: RowSeparator, ListHeaderComponent: tmp18Result, contentContainerStyle: null, scrollIndicatorInsets: null, viewabilityConfigCallbackPairs, accessibilityLabel: intl.string(extraData(2711)["EZRv/H"]) };
    tmp18Result = undefined;
    FlashList = tmp2(7529).FlashList;
    if ("error" === snapshot.status) {
      const obj13 = { onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
      tmp18Result = tmp18(tmp2(18274).WaterwheelsDiscoverRefreshError, obj13);
    }
    ({ contentContainer: obj8.contentContainerStyle, scrollIndicator: obj8.scrollIndicatorInsets } = memo);
    intl = tmp2(1112).intl;
    loadId = snapshot.loadId;
    let tmp21 = null;
    if (loadId == null) {
      loadId = WaterwheelsDiscoverPanel_str;
    }
  }
  return closure_11(tmp19, obj6);
}
const View = react_native.View;
const UserSettingsSections = Constants.UserSettingsSections;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
const WaterwheelsDiscoverPanel_str = "WaterwheelsDiscoverPanel";
let c14 = 0;
let obj = { content: { flex: 1 }, feed: { flex: 1 }, separator: obj2 };
obj2 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_15 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx");

export default function WaterwheelsDiscoverPanel(style) {
  let id;
  let items2;
  let tmp9;
  let waterwheelsDiscoverEnabled;
  style = style.style;
  let tmp = closure_15();
  let obj = waterwheelsDiscoverEnabled(8884);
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
  const obj3 = { style, children: tmp9 };
  tmp9 = null;
  const tmp7 = gateReady;
  const tmp8 = gateReady(18015);
  if (waterwheelsDiscoverEnabled) {
    const obj4 = { style: tmp.content, children: items2 };
    items2 = [closure_11(tmp7(18278), {}), ];
    const obj5 = { enabled: waterwheelsDiscoverEnabled };
    items2[1] = closure_11(WaterwheelsDiscoverFeed, obj5, userId);
    tmp9 = closure_12(View, obj4);
  }
  return closure_11(tmp8, obj3);
};
