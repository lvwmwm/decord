// Module ID: 7665
// Function ID: 7666
// Name: HotspotStore
// Dependencies: [7666, 2, 7667, 7668]

// Module 7665 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7668 */;
import HotspotStore from "hotspot/HotspotStore" /* 7666 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7667 */;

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
