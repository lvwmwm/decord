// Module ID: 7690
// Function ID: 7691
// Name: HotspotStore
// Dependencies: [7691, 2, 7692, 7693]

// Module 7690 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7693 */;
import HotspotStore from "hotspot/HotspotStore" /* 7691 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7692 */;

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
