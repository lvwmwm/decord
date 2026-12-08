// Module ID: 10688
// Function ID: 10689
// Name: Share
// Dependencies: [1381, 10689, 10690, 2]

// Module 10688 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10689 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10690 */;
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
