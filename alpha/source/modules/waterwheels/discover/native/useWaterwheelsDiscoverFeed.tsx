// Module ID: 18313
// Function ID: 18314
// Name: useWaterwheelsDiscoverFeed
// Dependencies: [32, 19, 1248, 8937, 502, 1389, 8950, 8949, 504, 8946, 18314, 18319, 18320, 2]
// Exports: default, useWaterwheelsDiscoverInitialRequest

// Module 18313 (useWaterwheelsDiscoverFeed)
import DiscoverRequestState from "DiscoverRequestState" /* 8946 */;
import ICYMIActionCreatorsDefault from "ICYMIActionCreators" /* 8949 */;
import useWaterwheelsCardEligibilityDefault from "useWaterwheelsCardEligibility" /* 18314 */;
import WaterwheelsDiscoverFeedState from "WaterwheelsDiscoverFeedState" /* 18319 */;
import useWaterwheelsDiscoverGameMetadataDefault from "useWaterwheelsDiscoverGameMetadata" /* 18320 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import ICYMIStore from "ICYMIStore" /* 8937 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1389 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8950 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault;

function retryWaterwheelsDiscover() {
  let isPickerOpenResult = InterestPickerSessionStore.isPickerOpen();
  if (!isPickerOpenResult) {
    const obj = ICYMIActionCreatorsDefault;
    isPickerOpenResult = obj.hasDiscoverRequestInFlight();
  }
  if (!isPickerOpenResult) {
    const obj2 = ICYMIActionCreatorsDefault;
    const dehydrated = obj2.fetchDehydrated();
  }
}
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/useWaterwheelsDiscoverFeed.tsx");

export default function useWaterwheelsDiscoverFeed(arg0) {
  let EMPTY_DISCOVER_SNAPSHOT;
  let closure_1;
  let discoverSnapshot;
  let first;
  let str2;
  let tmp8;
  let tmp = EMPTY_DISCOVER_SNAPSHOT;
  let obj = EMPTY_DISCOVER_SNAPSHOT(504);
  const items = [ICYMIStore, ApexExperimentStore, AuthenticationStore, UserStore];
  EMPTY_DISCOVER_SNAPSHOT = obj.useStateFromStores(items, () => discoverSnapshot.getDiscoverSnapshot());
  if (!arg0) {
    EMPTY_DISCOVER_SNAPSHOT = tmp(8946).EMPTY_DISCOVER_SNAPSHOT;
  }
  const tmp3 = useWaterwheelsCardEligibilityDefault();
  importDefault = tmp3;
  const items1 = [EMPTY_DISCOVER_SNAPSHOT, tmp3];
  const memo = react.useMemo(() => {
    const obj = WaterwheelsDiscoverFeedState;
    return obj.selectWaterwheelsDiscoverEntries(EMPTY_DISCOVER_SNAPSHOT, (layout) => {
      const tmp = "carousel" !== layout.layout.type && closure_1_1(layout);
      return tmp;
    });
  }, items1);
  const tmp5 = useWaterwheelsDiscoverGameMetadataDefault(EMPTY_DISCOVER_SNAPSHOT.loadId, memo);
  [first, tmp8] = react.useState(null);
  let tmp10 = !tmp9;
  if (tmp5 || !EMPTY_DISCOVER_SNAPSHOT.hasSnapshot || !arg0) {
    tmp10 = null != first && first.snapshot === EMPTY_DISCOVER_SNAPSHOT && first.entries === memo;
  }
  if (!tmp10) {
    const obj2 = { snapshot: EMPTY_DISCOVER_SNAPSHOT, entries: memo };
    tmp8(obj2);
  }
  let tmp13 = EMPTY_DISCOVER_SNAPSHOT;
  if (!(tmp5 || !EMPTY_DISCOVER_SNAPSHOT.hasSnapshot || !arg0)) {
    let snapshot;
    if (first != null) {
      snapshot = first.snapshot;
    }
    if (snapshot == null) {
      snapshot = EMPTY_DISCOVER_SNAPSHOT;
    }
    tmp13 = snapshot;
  }
  let arr3 = memo;
  if (!(tmp5 || !EMPTY_DISCOVER_SNAPSHOT.hasSnapshot || !arg0)) {
    let entries;
    if (first != null) {
      entries = first.entries;
    }
    if (entries == null) {
      entries = memo;
    }
    arr3 = entries;
  }
  const obj3 = { snapshot: tmp13, entries: arr3, status: str2, retry: retryWaterwheelsDiscover };
  if (tmp5) {
    const tmpResult = tmp(18319);
    str2 = tmpResult.getWaterwheelsDiscoverFeedStatus(tmp13, arr3.length);
  } else {
    str2 = "loading";
    if (null != first) {
      str2 = "loading";
    }
  }
  return obj3;
};
export { retryWaterwheelsDiscover };
export function useWaterwheelsDiscoverInitialRequest(enabled, visible, snapshot) {
  _require = enabled;
  let closure_1 = visible;
  dependencyMap = snapshot;
  let obj = require("get initialized");
  const items = [InterestPickerSessionStore];
  const stateFromStores = obj.useStateFromStores(items, () => InterestPickerSessionStore.isPickerOpen());
  const ref = react.useRef(false);
  const items1 = [enabled, visible];
  const effect = react.useEffect(() => {
    const tmp = visible;
    if (tmp) {
      const tmp3 = enabled;
      if (tmp3) {
        if (!ref.current) {
          tmp4.current = true;
          discoverSnapshot = ICYMIStore.getDiscoverSnapshot();
          const _Date = Date;
          const timestamp = Date.now();
          let canAutoRetryDiscoverResult = "error" === discoverSnapshot.status;
          if (canAutoRetryDiscoverResult) {
            const obj = ICYMIActionCreatorsDefault;
            canAutoRetryDiscoverResult = obj.canAutoRetryDiscover();
          }
          if (!canAutoRetryDiscoverResult) {
            let hasSnapshot = discoverSnapshot.hasSnapshot && "success" === discoverSnapshot.status;
            if (hasSnapshot) {
              let tmp13 = null == discoverSnapshot.loadedAt;
              if (!tmp13) {
                const diff = timestamp - discoverSnapshot.loadedAt;
                tmp13 = diff >= DiscoverRequestState.DISCOVER_SNAPSHOT_MAX_AGE_MS;
              }
              hasSnapshot = tmp13;
            }
            canAutoRetryDiscoverResult = hasSnapshot;
          }
          if (canAutoRetryDiscoverResult) {
            canAutoRetryDiscoverResult = null == discoverSnapshot.retryAfterAt || timestamp >= discoverSnapshot.retryAfterAt;
          }
          if (canAutoRetryDiscoverResult) {
            canAutoRetryDiscoverResult = !InterestPickerSessionStore.isPickerOpen();
          }
          if (canAutoRetryDiscoverResult) {
            const obj2 = ICYMIActionCreatorsDefault;
            canAutoRetryDiscoverResult = !obj2.hasDiscoverRequestInFlight();
          }
          if (canAutoRetryDiscoverResult) {
            const obj3 = ICYMIActionCreatorsDefault;
            const dehydrated = obj3.fetchDehydrated();
          }
        }
      }
    } else {
      ref.current = false;
    }
  }, items1);
  const items2 = [enabled, visible, snapshot, stateFromStores];
  const effect1 = react.useEffect(() => {
    let obj3;
    let tmp;
    let tmp2;
    if (enabled) {
      if (visible) {
        let tmp3 = snapshot;
        if ("idle" === snapshot.status) {
          const obj5 = InterestPickerSessionStore;
          if (!InterestPickerSessionStore.isPickerOpen()) {
            function requestWhenReady() {
              let obj2;
              const tmp2 = enabled(snapshot[11]);
              const shouldRequestWaterwheelsDiscover = tmp2.shouldRequestWaterwheelsDiscover;
              const obj = { enabled, visible, snapshot: discoverSnapshot.getDiscoverSnapshot(), hasRequestInFlight: obj2.hasDiscoverRequestInFlight(), isPickerOpen: InterestPickerSessionStore.isPickerOpen() };
              obj2 = visible(snapshot[7]);
              const tmp = snapshot;
              const tmp3 = visible;
              if (shouldRequestWaterwheelsDiscover(obj)) {
                const tmp3Result = tmp3(tmp[7]);
                const dehydrated = tmp3Result.fetchDehydrated();
              }
            }
            let obj = ICYMIActionCreatorsDefault;
            const result = obj.subscribeDiscoverRequests(requestWhenReady);
            let obj2 = { enabled: tmp, visible: tmp2, snapshot: ICYMIStore.getDiscoverSnapshot(), hasRequestInFlight: obj3.hasDiscoverRequestInFlight(), isPickerOpen: obj5.isPickerOpen() };
            let shouldRequestWaterwheelsDiscover = WaterwheelsDiscoverFeedState.shouldRequestWaterwheelsDiscover;
            WaterwheelsDiscoverFeedState;
            obj3 = ICYMIActionCreatorsDefault;
            const tmp4 = importDefault;
            if (shouldRequestWaterwheelsDiscover(obj2)) {
              const tmp4Result = tmp4(8949);
              let dehydrated = tmp4Result.fetchDehydrated();
            }
            return result;
          }
        }
      }
    }
  }, items2);
}
