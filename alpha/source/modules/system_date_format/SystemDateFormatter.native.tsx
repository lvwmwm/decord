// Module ID: 15829
// Function ID: 15830
// Name: SystemDateFormatter
// Dependencies: [15830, 1381, 2]
// Exports: supportsSystemDateFormatter

// Module 15829 (SystemDateFormatter)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import react_native from "react-native" /* 15830 */;
import size from "module_2" /* 2 */;

let activateResult;
if (react_native != null) {
  activateResult = react_native.activate();
}
let prop;
if (true === activateResult) {
  prop = global.__DiscordCreateDateFormatter;
}
const result = size.fileFinishedImporting("modules/system_date_format/SystemDateFormatter.native.tsx");

export const makeFormatter = prop;
export function supportsSystemDateFormatter() {
  const obj = PlatformUtils;
  return obj.isIOS();
}
