// Module ID: 18859
// Function ID: 18860
// Name: useWaterwheelsDiscoverAnalytics
// Dependencies: [32, 19, 17, 502, 5697, 1071, 18857, 1509, 18860, 18861, 9103, 18851, 572, 2]
// Exports: default, useWaterwheelsDiscoverVisibility

// Module 18859 (useWaterwheelsDiscoverAnalytics)
import react_native from "react-native" /* 17 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 9103 */;
import WaterwheelsDiscoverFeedState from "WaterwheelsDiscoverFeedState" /* 18857 */;
import WaterwheelsDiscoverAnalytics from "WaterwheelsDiscoverAnalytics" /* 18861 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5697 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, navigation;

let tmp;
const WaterwheelsDiscoverJoinAttribution = tmp(18851);
function toAnalyticsItems(arg0) {
  const items = [];
  const iter = arg0[Symbol.iterator]();
  while (iter !== undefined) {
    let item = iter.next().item;
    if (null != item) {
      let push = items.push;
      let obj = WaterwheelsDiscoverFeedState;
      let arr = push(obj.toDiscoverAnalyticsItem(tmp));
    }
    continue;
  }
  return items;
}
const AppState = react_native.AppState;
const WATERWHEELS = Constants.WATERWHEELS;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/useWaterwheelsDiscoverAnalytics.tsx");

export default function useWaterwheelsDiscoverAnalytics(arg0, arg1) {
  let c2;
  let initialized;
  let items3;
  let items4;
  let items5;
  let memo;
  let tmp4;
  let visible;
  _require = arg0;
  let closure_1 = arg1;
  const first = memo(react.useState(() => {
    const waterwheelsDiscoverAnalyticsSession = new closure_0(first[8]).WaterwheelsDiscoverAnalyticsSession(closure_0(first[9]).discoverAnalyticsTracker);
    return waterwheelsDiscoverAnalyticsSession;
  }), 1)[0];
  c2 = undefined;
  let obj = require("Link");
  navigation = obj.useNavigation();
  let tmp3 = memo(react.useState({ visible: false, initialized: false }), 2);
  [tmp4, c2] = tmp3;
  let items = [navigation, first];
  const effect = react.useEffect(() => {
    const f145744 = (initialized) => {
      let tmp = initialized;
      if (!initialized.initialized) {
        tmp = { visible, initialized: true };
        const obj = { visible, initialized: true };
      }
      return tmp;
    };
    function update() {
      const tmp = c0 && closure_1 && SelectedGuildStore.getGuildId() === WATERWHEELS;
      closure_0 = tmp;
      const obj = first;
      if (first != null) {
        obj.setVisible(tmp);
      }
      update(f145744);
    }
    let c0 = navigation.isFocused();
    navigation = "active" === closure_1_5.currentState;
    let closure_3 = navigation.addListener("focus", () => {
      c0 = true;
      const tmp = closure_1 && SelectedGuildStore.getGuildId() === WATERWHEELS;
      closure_0 = tmp;
      const obj = first;
      if (first != null) {
        obj.setVisible(tmp);
      }
      update(f145744);
    });
    let closure_4 = navigation.addListener("blur", () => {
      c0 = false;
      const obj = first;
      if (first != null) {
        obj.setVisible(false);
      }
      update(f145744);
    });
    let closure_5 = closure_1_5.addEventListener("change", (event) => {
      let tmp = "active" === event;
      closure_1 = tmp;
      closure_0 = undefined;
      let tmp2 = c0 && tmp;
      if (tmp2) {
        tmp2 = SelectedGuildStore.getGuildId() === WATERWHEELS;
      }
      closure_0 = tmp2;
      let obj = first;
      if (first != null) {
        obj.setVisible(tmp2);
      }
      update(f145744);
    });
    let obj = closure_1_7;
    closure_1_7.addChangeListener(update);
    closure_0 = undefined;
    let tmp2 = c0 && navigation;
    if (tmp2) {
      tmp2 = obj.getGuildId() === closure_1_8;
    }
    closure_0 = tmp2;
    const obj2 = c0;
    if (c0 != null) {
      obj2.setVisible(tmp2);
    }
    update(f145744);
    return () => {
      closure_3();
      closure_4();
      closure_5.remove();
      SelectedGuildStore.removeChangeListener(update);
      const obj = first;
      if (first != null) {
        obj.dispose();
      }
    };
  }, items);
  const items1 = [arg1];
  ({ visible, initialized } = tmp4);
  memo = react.useMemo(() => closure_1.map(WaterwheelsDiscoverFeedState.toDiscoverAnalyticsItem), items1);
  const items2 = [first, arg0, memo];
  const layoutEffect = react.useLayoutEffect(() => {
    first.setFeed(closure_0, memo);
  }, items2);
  let obj2 = {
    visible,
    visibilityInitialized: initialized,
    viewabilityConfigCallbackPairs: react.useMemo(() => {
      const items = [, ];
      const obj = {
        viewabilityConfig: { waitForInteraction: false, viewAreaCoveragePercentThreshold: 100, minimumViewTime: 50 },
        onViewableItemsChanged(viewableItems) {
          return first.trackSeenBatch(toAnalyticsItems(viewableItems.viewableItems));
        }
      };
      items[0] = obj;
      items[1] = {
        viewabilityConfig: { waitForInteraction: false, itemVisiblePercentThreshold: 50, minimumViewTime: 50 },
        onViewableItemsChanged(viewableItems) {
          return first.updateDwellItems(toAnalyticsItems(viewableItems.viewableItems));
        }
      };
      return items;
    }, items3),
    trackAction: react.useCallback((announcement, type, arg2) => {
      const trackAction = first.trackAction;
      const obj = WaterwheelsDiscoverFeedState;
      const result = obj.toDiscoverAnalyticsItem(announcement);
      const obj2 = WaterwheelsDiscoverAnalytics;
      const discoverActionParameters = obj2.getDiscoverActionParameters(type, arg2);
      const trackActionResult = trackAction(result, discoverActionParameters, type.type === WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD);
      if (null != trackActionResult) {
        const tmpResult = WaterwheelsDiscoverJoinAttribution;
        return tmpResult.captureDiscoverJoinAttribution(AuthenticationStore, trackActionResult, DispatcherDefault);
      }
    }, items4),
    trackScroll: react.useCallback(() => first.recordActivity(), items5)
  };
  items3 = [first];
  items4 = [first];
  items5 = [first];
  return obj2;
};
export function useWaterwheelsDiscoverVisibility(arg0) {
  let closure_0;
  let closure_2;
  let first;
  _require = arg0;
  const obj = require("Link");
  navigation = obj.useNavigation();
  [first, dependencyMap] = react.useState({ visible: false, initialized: false });
  const items = [navigation, arg0];
  const effect = react.useEffect(() => {
    const f145744 = (initialized) => {
      let tmp = initialized;
      if (!initialized.initialized) {
        tmp = { visible, initialized: true };
        const obj = { visible, initialized: true };
      }
      return tmp;
    };
    function update() {
      const tmp = c0 && closure_1 && SelectedGuildStore.getGuildId() === WATERWHEELS;
      closure_0 = tmp;
      const obj = first;
      if (first != null) {
        obj.setVisible(tmp);
      }
      update(f145744);
    }
    let c0 = navigation.isFocused();
    navigation = "active" === closure_1_5.currentState;
    let closure_3 = navigation.addListener("focus", () => {
      c0 = true;
      const tmp = closure_1 && SelectedGuildStore.getGuildId() === WATERWHEELS;
      closure_0 = tmp;
      const obj = first;
      if (first != null) {
        obj.setVisible(tmp);
      }
      update(f145744);
    });
    let closure_4 = navigation.addListener("blur", () => {
      c0 = false;
      const obj = first;
      if (first != null) {
        obj.setVisible(false);
      }
      update(f145744);
    });
    let closure_5 = closure_1_5.addEventListener("change", (event) => {
      let tmp = "active" === event;
      closure_1 = tmp;
      closure_0 = undefined;
      let tmp2 = c0 && tmp;
      if (tmp2) {
        tmp2 = SelectedGuildStore.getGuildId() === WATERWHEELS;
      }
      closure_0 = tmp2;
      let obj = first;
      if (first != null) {
        obj.setVisible(tmp2);
      }
      update(f145744);
    });
    let obj = closure_1_7;
    closure_1_7.addChangeListener(update);
    closure_0 = undefined;
    let tmp2 = c0 && navigation;
    if (tmp2) {
      tmp2 = obj.getGuildId() === closure_1_8;
    }
    closure_0 = tmp2;
    const obj2 = c0;
    if (c0 != null) {
      obj2.setVisible(tmp2);
    }
    update(f145744);
    return () => {
      closure_3();
      closure_4();
      closure_5.remove();
      SelectedGuildStore.removeChangeListener(update);
      const obj = first;
      if (first != null) {
        obj.dispose();
      }
    };
  }, items);
  return first;
}
