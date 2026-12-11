// Module ID: 9003
// Function ID: 9004
// Name: selectDiscoverSnapshot
// Dependencies: [32, 8986, 8995, 2]
// Exports: selectDiscoverSnapshot

// Module 9003 (selectDiscoverSnapshot)
import ICYMITypes from "ICYMITypes" /* 8986 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let set;

const result = size.fileFinishedImporting("modules/icymi/selectDiscoverSnapshot.tsx");

export function selectDiscoverSnapshot(items, fn) {
  let tmp6;
  let tmp7;
  items = [];
  set = new Set();
  const entries = items.entries();
  const tmp2 = entries[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    let tmp8 = tmp7;
    let tmp9 = require;
    if (tmp7.type === ICYMITypes.ICYMIItemTypes.DISCOVER_ITEM) {
      let tmp9Result = tmp9(8995);
      let data = tmp8.data;
      let item;
      let parseWaterwheelsCard = tmp9Result.parseWaterwheelsCard;
      if (data != null) {
        item = data.item;
      }
      let parseWaterwheelsCardResult = parseWaterwheelsCard(item);
      let tmp13 = parseWaterwheelsCardResult;
      if (parseWaterwheelsCardResult.ok) {
        let tmp9Result2 = tmp9(8995);
        if (tmp9Result2.isSupportedDiscoverCard(tmp13.card)) {
          if (!set.has(tmp13.card.id)) {
            let addResult = set.add(tmp13.card.id);
            let obj = { brokerPosition: tmp6, card: tmp13.card };
            let merged = Object.assign(tmp8);
            let tmp22 = obj;
            let arr = items.push(obj);
            if (fn != null) {
              let tmp26 = fn(tmp8, tmp22);
            }
          }
        }
      }
    }
    continue;
  }
  return items;
}
