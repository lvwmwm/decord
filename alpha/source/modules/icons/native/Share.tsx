// Module ID: 10701
// Function ID: 10702
// Name: Share
// Dependencies: [1381, 10702, 10703, 2]

// Module 10701 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10702 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10703 */;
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
