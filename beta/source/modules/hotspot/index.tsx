// Module ID: 7666
// Function ID: 7667
// Name: HotspotStore
// Dependencies: [7667, 2, 7668, 7669]

// Module 7666 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7669 */;
import HotspotStore from "hotspot/HotspotStore" /* 7667 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7668 */;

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
