// Module ID: 7893
// Function ID: 7894
// Name: HotspotStore
// Dependencies: [7894, 2, 7895, 7896]

// Module 7893 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7896 */;
import HotspotStore from "hotspot/HotspotStore" /* 7894 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7895 */;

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
