// Module ID: 18548
// Function ID: 18549
// Name: appendSearchPageSkus
// Dependencies: [2]
// Exports: appendSearchPageSkus

// Module 18548 (appendSearchPageSkus)
import size from "module_2" /* 2 */;

let set;

const result = size.fileFinishedImporting("modules/collectibles/utils/appendSearchPageSkus.tsx");

export function appendSearchPageSkus(firstPageSkus, pageSkus) {
  const self = this;
  set = new Set(firstPageSkus);
  const items = [];
  const iter = pageSkus[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (!set.has(nextResult)) {
      let addResult = set.add(tmp2);
      let arr = items.push(tmp2);
    }
    continue;
  }
  let tmp6 = firstPageSkus;
  if (items.length > 0) {
    const items1 = [];
    HermesBuiltin.arraySpread(items1, items, HermesBuiltin.arraySpread(items1, firstPageSkus, 0));
    tmp6 = items1;
  }
  return tmp6;
}
