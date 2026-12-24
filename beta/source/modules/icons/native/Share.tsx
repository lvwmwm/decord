// Module ID: 10947
// Function ID: 10948
// Name: Share
// Dependencies: [1383, 10948, 10949, 2]

// Module 10947 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10948 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10949 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (PlatformUtils.isIOS()) {
  importDefaultResult = AssetRegistryDefault;
} else {
  importDefaultResult = AssetRegistryDefault2;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;
