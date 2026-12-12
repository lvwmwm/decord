// Module ID: 18926
// Function ID: 18927
// Name: createICYMIStyles
// Dependencies: [19, 5244, 18927, 2]
// Exports: createICYMIStyles

// Module 18926 (createICYMIStyles)
import ICYMIContext from "ICYMIContext" /* 18927 */;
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
