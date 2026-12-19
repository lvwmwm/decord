// Module ID: 7791
// Function ID: 7792
// Name: HotspotStore
// Dependencies: [7792, 2, 7793, 7794]

// Module 7791 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7794 */;
import HotspotStore from "hotspot/HotspotStore" /* 7792 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7793 */;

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
