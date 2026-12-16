// Module ID: 10831
// Function ID: 10832
// Name: Share
// Dependencies: [1382, 10832, 10833, 2]

// Module 10831 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10832 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10833 */;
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
