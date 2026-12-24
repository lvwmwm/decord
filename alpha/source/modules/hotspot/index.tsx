// Module ID: 7892
// Function ID: 7893
// Name: HotspotStore
// Dependencies: [7893, 2, 7894, 7895]

// Module 7892 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7895 */;
import HotspotStore from "hotspot/HotspotStore" /* 7893 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7894 */;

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
