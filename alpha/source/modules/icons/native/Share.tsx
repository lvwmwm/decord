// Module ID: 10737
// Function ID: 10738
// Name: Share
// Dependencies: [1381, 10738, 10739, 2]

// Module 10737 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10738 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10739 */;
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
