// Module ID: 10951
// Function ID: 10952
// Name: Share
// Dependencies: [1383, 10952, 10953, 2]

// Module 10951 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10952 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10953 */;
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
