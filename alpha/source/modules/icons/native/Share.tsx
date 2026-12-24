// Module ID: 10952
// Function ID: 10953
// Name: Share
// Dependencies: [1383, 10953, 10954, 2]

// Module 10952 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10953 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10954 */;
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
