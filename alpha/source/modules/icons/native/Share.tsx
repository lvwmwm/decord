// Module ID: 10949
// Function ID: 10950
// Name: Share
// Dependencies: [1383, 10950, 10951, 2]

// Module 10949 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10950 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10951 */;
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
