// Module ID: 10518
// Function ID: 10519
// Name: Share
// Dependencies: [1380, 10519, 10520, 2]

// Module 10518 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10519 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10520 */;
import PlatformUtils from "PlatformUtils" /* 1380 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (PlatformUtils.isIOS()) {
  importDefaultResult = AssetRegistryDefault;
} else {
  importDefaultResult = AssetRegistryDefault2;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;
