// Module ID: 10680
// Function ID: 10681
// Name: Share
// Dependencies: [1381, 10681, 10682, 2]

// Module 10680 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10681 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10682 */;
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
