// Module ID: 10754
// Function ID: 10755
// Name: Share
// Dependencies: [1381, 10755, 10756, 2]

// Module 10754 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10755 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10756 */;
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
