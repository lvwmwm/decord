// Module ID: 10591
// Function ID: 10592
// Name: Share
// Dependencies: [1381, 10592, 10593, 2]

// Module 10591 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10592 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10593 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (PlatformUtils.isIOS()) {
  importDefaultResult = AssetRegistryDefault;
} else {
  importDefaultResult = AssetRegistryDefault2;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;
