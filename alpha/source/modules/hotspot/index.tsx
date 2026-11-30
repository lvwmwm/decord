// Module ID: 7563
// Function ID: 7564
// Name: HotspotStore
// Dependencies: [7564, 2, 7566, 7567]

// Module 7563 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7567 */;
import HotspotStore from "hotspot/HotspotStore" /* 7564 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7566 */;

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
