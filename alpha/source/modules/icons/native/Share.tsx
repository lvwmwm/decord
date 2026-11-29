// Module ID: 10460
// Function ID: 10461
// Name: Share
// Dependencies: [1379, 10461, 10462, 2]

// Module 10460 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10461 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10462 */;
import PlatformUtils from "PlatformUtils" /* 1379 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (PlatformUtils.isIOS()) {
  importDefaultResult = AssetRegistryDefault;
} else {
  importDefaultResult = AssetRegistryDefault2;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;
