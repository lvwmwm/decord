// Module ID: 10525
// Function ID: 10526
// Name: Share
// Dependencies: [1380, 10526, 10527, 2]

// Module 10525 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10526 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10527 */;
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
