// Module ID: 7625
// Function ID: 7626
// Name: HotspotStore
// Dependencies: [7626, 2, 7627, 7628]

// Module 7625 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7628 */;
import HotspotStore from "hotspot/HotspotStore" /* 7626 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7627 */;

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
