// Module ID: 7668
// Function ID: 7669
// Name: HotspotStore
// Dependencies: [7669, 2, 7670, 7671]

// Module 7668 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7671 */;
import HotspotStore from "hotspot/HotspotStore" /* 7669 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7670 */;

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
