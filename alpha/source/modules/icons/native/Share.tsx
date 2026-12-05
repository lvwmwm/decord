// Module ID: 10642
// Function ID: 10643
// Name: Share
// Dependencies: [1381, 10643, 10644, 2]

// Module 10642 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10643 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10644 */;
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
