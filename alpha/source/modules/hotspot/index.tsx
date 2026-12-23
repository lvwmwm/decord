// Module ID: 7889
// Function ID: 7890
// Name: HotspotStore
// Dependencies: [7890, 2, 7891, 7892]

// Module 7889 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7892 */;
import HotspotStore from "hotspot/HotspotStore" /* 7890 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7891 */;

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
