// Module ID: 10953
// Function ID: 10954
// Name: Share
// Dependencies: [1383, 10954, 10955, 2]

// Module 10953 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10954 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10955 */;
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
