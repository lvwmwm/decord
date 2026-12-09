// Module ID: 10678
// Function ID: 10679
// Name: Share
// Dependencies: [1381, 10679, 10680, 2]

// Module 10678 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10679 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10680 */;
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
