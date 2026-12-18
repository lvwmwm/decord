// Module ID: 7819
// Function ID: 7820
// Name: HotspotStore
// Dependencies: [7820, 2, 7821, 7822]

// Module 7819 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7822 */;
import HotspotStore from "hotspot/HotspotStore" /* 7820 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7821 */;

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
