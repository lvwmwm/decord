// Module ID: 7723
// Function ID: 7724
// Name: HotspotStore
// Dependencies: [7724, 2, 7725, 7726]

// Module 7723 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7726 */;
import HotspotStore from "hotspot/HotspotStore" /* 7724 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7725 */;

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
