// Module ID: 19040
// Function ID: 19041
// Name: createICYMIStyles
// Dependencies: [19, 5310, 19041, 2]
// Exports: createICYMIStyles

// Module 19040 (createICYMIStyles)
import ICYMIContext from "ICYMIContext" /* 19041 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/icymi/native/createICYMIStyles.tsx");

export function createICYMIStyles(rect) {
  let closure_0;
  const obj = require("createStyles");
  _require = obj.createStyles(rect);
  return function useStyles() {
    const items = [...arguments];
    const useContext = react.useContext;
    const items1 = [useContext(ICYMIContext.ICYMIContext), ...items];
    return closure_0(...items);
  };
}
