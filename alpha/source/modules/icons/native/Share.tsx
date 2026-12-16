// Module ID: 10833
// Function ID: 10834
// Name: Share
// Dependencies: [1382, 10834, 10835, 2]

// Module 10833 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10834 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10835 */;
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
