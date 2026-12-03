// Module ID: 18868
// Function ID: 18869
// Name: createICYMIStyles
// Dependencies: [19, 5154, 18869, 2]
// Exports: createICYMIStyles

// Module 18868 (createICYMIStyles)
import ICYMIContext from "ICYMIContext" /* 18869 */;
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
