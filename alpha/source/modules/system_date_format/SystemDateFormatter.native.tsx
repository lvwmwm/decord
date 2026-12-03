// Module ID: 15689
// Function ID: 15690
// Name: SystemDateFormatter
// Dependencies: [15690, 1380, 2]
// Exports: supportsSystemDateFormatter

// Module 15689 (SystemDateFormatter)
import PlatformUtils from "PlatformUtils" /* 1380 */;
import react_native from "react-native" /* 15690 */;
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
