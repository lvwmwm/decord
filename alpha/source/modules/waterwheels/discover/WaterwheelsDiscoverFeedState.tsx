// Module ID: 18759
// Function ID: 18760
// Name: WaterwheelsDiscoverFeedState
// Dependencies: [2]
// Exports: getWaterwheelsDiscoverFeedStatus, selectWaterwheelsDiscoverEntries, shouldRequestWaterwheelsDiscover, toDiscoverAnalyticsItem

// Module 18759 (WaterwheelsDiscoverFeedState)
import size from "module_2" /* 2 */;

let set;

const result = size.fileFinishedImporting("modules/waterwheels/discover/WaterwheelsDiscoverFeedState.tsx");

export function toDiscoverAnalyticsItem(announcement) {
  if ("announcement" in announcement) {
    announcement = announcement.announcement;
    return { itemId: announcement.itemId, index: 0, brokerPosition: -1, loadId: announcement.loadId, score: null, cardType: "announcement", messageId: announcement.messageId };
  } else {
    const obj = { itemId: null, index: null, brokerPosition: null, loadId: null, score: null, cardType: announcement.card.type };
    ({ itemId: obj.itemId, displayIndex: obj.index, brokerPosition: obj.brokerPosition, loadId: obj.loadId, score: obj.score } = announcement);
    return obj;
  }
}
export function selectWaterwheelsDiscoverEntries(storeSnapshot, fn) {
  let score;
  const loadId = storeSnapshot.loadId;
  if (storeSnapshot.hasSnapshot) {
    if (null != loadId) {
      const items1 = [];
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set();
      const _Set2 = Set;
      const self3 = this;
      const self4 = this;
      const set1 = new Set();
      let flag = false;
      const items = storeSnapshot.items;
      const iter = items[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp5 = nextResult;
        if (!set.has(nextResult.id)) {
          if (!set1.has(tmp5.card.id)) {
            if (fn(tmp5.card)) {
              if ("connection" !== tmp5.card.type) {
                let addResult = set.add(tmp5.id);
                let addResult1 = set1.add(tmp5.card.id);
                let obj = { key: "" + loadId + ":" + tmp5.id, itemId: tmp5.card.id, displayIndex: items1.length, brokerPosition: tmp5.brokerPosition, loadId, score, card: tmp5.card };
                let _HermesInternal = HermesInternal;
                let push = items1.push;
                score = tmp5.score;
                if (score == null) {
                  score = null;
                }
                let arr = push(obj);
              } else {
                let tmp9 = flag;
                if (!tmp9) {
                  if (items1.length >= 4) {
                    flag = true;
                  }
                }
                continue;
              }
              continue;
            }
          }
        }
        continue;
      }
      return items1;
    }
  }
  return [];
}
export function getWaterwheelsDiscoverFeedStatus(snapshot, length) {
  if (length > 0) {
    return "cards";
  } else {
    const status = snapshot.status;
    if ("success" === status) {
      return "empty";
    } else if ("error" === status) {
      return "error";
    } else {
      return "loading";
    }
  }
}
export function shouldRequestWaterwheelsDiscover(visible) {
  let enabled;
  let hasRequestInFlight;
  let isPickerOpen;
  let snapshot;
  ({ enabled, snapshot, hasRequestInFlight, isPickerOpen } = visible);
  if (enabled) {
    enabled = visible.visible;
  }
  if (enabled) {
    enabled = "idle" === snapshot.status;
  }
  if (enabled) {
    enabled = !hasRequestInFlight;
  }
  if (enabled) {
    enabled = !isPickerOpen;
  }
  return enabled;
}
