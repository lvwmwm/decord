// Module ID: 7794
// Function ID: 7795
// Name: HotspotStore
// Dependencies: [7795, 2, 7796, 7797]

// Module 7794 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7797 */;
import HotspotStore from "hotspot/HotspotStore" /* 7795 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7796 */;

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
