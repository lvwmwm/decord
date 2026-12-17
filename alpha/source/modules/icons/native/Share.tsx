// Module ID: 10843
// Function ID: 10844
// Name: Share
// Dependencies: [1382, 10844, 10845, 2]

// Module 10843 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10844 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10845 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (PlatformUtils.isIOS()) {
  importDefaultResult = AssetRegistryDefault;
} else {
  importDefaultResult = AssetRegistryDefault2;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;
