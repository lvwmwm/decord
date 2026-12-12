// Module ID: 7724
// Function ID: 7725
// Name: HotspotStore
// Dependencies: [7725, 2, 7726, 7727]

// Module 7724 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7727 */;
import HotspotStore from "hotspot/HotspotStore" /* 7725 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7726 */;

const result = size.fileFinishedImporting("modules/hotspot/index.tsx");
for (const key10022 in Constants) {
  exports[key10022] = Constants[key10022];
  continue;
}
for (const key10026 in HotspotActionCreators) {
  exports[key10026] = HotspotActionCreators[key10026];
  continue;
}

export { HotspotStore };
