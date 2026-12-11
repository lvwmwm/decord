// Module ID: 7718
// Function ID: 7719
// Name: HotspotStore
// Dependencies: [7719, 2, 7720, 7721]

// Module 7718 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7721 */;
import HotspotStore from "hotspot/HotspotStore" /* 7719 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7720 */;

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
