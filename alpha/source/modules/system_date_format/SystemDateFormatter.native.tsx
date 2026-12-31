// Module ID: 16615
// Function ID: 16616
// Name: SystemDateFormatter
// Dependencies: [16616, 1383, 2]
// Exports: supportsSystemDateFormatter

// Module 16615 (SystemDateFormatter)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import react_native from "react-native" /* 16616 */;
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
