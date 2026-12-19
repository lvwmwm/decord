// Module ID: 18910
// Function ID: 18911
// Name: useWaterwheelsDiscoverFeed
// Dependencies: [32, 19, 1249, 9059, 502, 1391, 9072, 9071, 504, 9073, 9068, 18911, 18914, 18915, 2]
// Exports: default, useWaterwheelsDiscoverInitialRequest

// Module 18910 (useWaterwheelsDiscoverFeed)
import DiscoverRequestState from "DiscoverRequestState" /* 9068 */;
import ICYMIActionCreatorsDefault from "ICYMIActionCreators" /* 9071 */;
import useWaterwheelsCardEligibilityDefault from "useWaterwheelsCardEligibility" /* 18911 */;
import WaterwheelsDiscoverFeedState from "WaterwheelsDiscoverFeedState" /* 18914 */;
import useWaterwheelsDiscoverGameMetadataDefault from "useWaterwheelsDiscoverGameMetadata" /* 18915 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1249 */;
import ICYMIStore from "ICYMIStore" /* 9059 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1391 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 9072 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, discoverSnapshot, importDefault;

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
  let announcementEnabled;
  let closure_1;
  let first;
  let storeSlot;
  let storeSnapshot;
  let str2;
  let tmp10;
  let tmp19;
  let tmp = storeSnapshot;
  let obj = storeSnapshot(504);
  const items = [ICYMIStore, ApexExperimentStore, AuthenticationStore, UserStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let obj2;
    const obj = { storeSnapshot: ICYMIStore.getDiscoverSnapshot(), storeSlot: ICYMIStore.getDiscoverAnnouncementSlot(), announcementEnabled: obj2.getDiscoverAnnouncementEnabled("WaterwheelsDiscoverFeed") };
    obj2 = storeSnapshot(dependencyMap[9]);
    return obj;
  });
  ({ storeSnapshot, storeSlot, announcementEnabled } = stateFromStoresObject);
  if (!arg0) {
    storeSnapshot = tmp(9068).EMPTY_DISCOVER_SNAPSHOT;
  }
  let tmp4 = null;
  if (arg0) {
    tmp4 = storeSlot;
  }
  const tmp5 = useWaterwheelsCardEligibilityDefault();
  importDefault = tmp5;
  const items1 = [storeSnapshot, tmp5];
  const memo = react.useMemo(() => {
    const obj = WaterwheelsDiscoverFeedState;
    return obj.selectWaterwheelsDiscoverEntries(storeSnapshot, (layout) => {
      const tmp = "carousel" !== layout.layout.type && closure_1_1(layout);
      return tmp;
    });
  }, items1);
  const tmp7 = useWaterwheelsDiscoverGameMetadataDefault(storeSnapshot.loadId, memo);
  [first, tmp10] = react.useState(null);
  let tmp12 = !tmp11;
  if (tmp7 || !storeSnapshot.hasSnapshot || !arg0) {
    tmp12 = null != first && first.snapshot === storeSnapshot && first.entries === memo && first.slot === tmp4;
  }
  if (!tmp12) {
    let obj2 = { snapshot: storeSnapshot, entries: memo, slot: tmp4 };
    tmp10(obj2);
  }
  let tmp15 = storeSnapshot;
  if (!(tmp7 || !storeSnapshot.hasSnapshot || !arg0)) {
    let snapshot;
    if (first != null) {
      snapshot = first.snapshot;
    }
    if (snapshot == null) {
      snapshot = storeSnapshot;
    }
    tmp15 = snapshot;
  }
  let arr3 = memo;
  if (!(tmp7 || !storeSnapshot.hasSnapshot || !arg0)) {
    let entries;
    if (first != null) {
      entries = first.entries;
    }
    if (entries == null) {
      entries = memo;
    }
    arr3 = entries;
  }
  if (!(tmp7 || !storeSnapshot.hasSnapshot || !arg0)) {
    let slot;
    if (first != null) {
      slot = first.slot;
    }
    tmp4 = slot;
  }
  const obj3 = { snapshot: tmp15, announcementSlot: tmp19, entries: arr3, status: str2, retry: retryWaterwheelsDiscover };
  tmp19 = null;
  if (null != tmp4) {
    tmp19 = null;
    if (null != tmp4.announcement === announcementEnabled) {
      tmp19 = tmp4;
    }
  }
  if (tmp7) {
    const tmpResult = tmp(18914);
    str2 = tmpResult.getWaterwheelsDiscoverFeedStatus(tmp15, arr3.length);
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
              const tmp2 = enabled(snapshot[12]);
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
              const tmp4Result = tmp4(9071);
              let dehydrated = tmp4Result.fetchDehydrated();
            }
            return result;
          }
        }
      }
    }
  }, items2);
}
