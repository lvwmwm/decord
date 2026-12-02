// Module ID: 10517
// Function ID: 10518
// Name: Share
// Dependencies: [1380, 10518, 10519, 2]

// Module 10517 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10518 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10519 */;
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
