// Module ID: 7891
// Function ID: 7892
// Name: HotspotStore
// Dependencies: [7892, 2, 7893, 7894]

// Module 7891 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7894 */;
import HotspotStore from "hotspot/HotspotStore" /* 7892 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7893 */;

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
