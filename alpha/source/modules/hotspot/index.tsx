// Module ID: 7670
// Function ID: 7671
// Name: HotspotStore
// Dependencies: [7671, 2, 7672, 7673]

// Module 7670 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7673 */;
import HotspotStore from "hotspot/HotspotStore" /* 7671 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7672 */;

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
