// Module ID: 7620
// Function ID: 7621
// Name: HotspotStore
// Dependencies: [7621, 2, 7623, 7624]

// Module 7620 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7624 */;
import HotspotStore from "hotspot/HotspotStore" /* 7621 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7623 */;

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
