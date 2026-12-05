// Module ID: 7692
// Function ID: 7693
// Name: HotspotStore
// Dependencies: [7693, 2, 7694, 7695]

// Module 7692 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7695 */;
import HotspotStore from "hotspot/HotspotStore" /* 7693 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7694 */;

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
