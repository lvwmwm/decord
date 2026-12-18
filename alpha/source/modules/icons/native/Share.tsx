// Module ID: 10861
// Function ID: 10862
// Name: Share
// Dependencies: [1382, 10862, 10863, 2]

// Module 10861 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10862 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10863 */;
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
