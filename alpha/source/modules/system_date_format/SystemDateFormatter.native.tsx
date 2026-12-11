// Module ID: 15985
// Function ID: 15986
// Name: SystemDateFormatter
// Dependencies: [15986, 1381, 2]
// Exports: supportsSystemDateFormatter

// Module 15985 (SystemDateFormatter)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import react_native from "react-native" /* 15986 */;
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
