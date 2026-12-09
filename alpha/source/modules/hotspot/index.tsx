// Module ID: 7684
// Function ID: 7685
// Name: HotspotStore
// Dependencies: [7685, 2, 7686, 7687]

// Module 7684 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7687 */;
import HotspotStore from "hotspot/HotspotStore" /* 7685 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7686 */;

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
