// Module ID: 18708
// Function ID: 18709
// Name: createICYMIStyles
// Dependencies: [19, 5186, 18709, 2]
// Exports: createICYMIStyles

// Module 18708 (createICYMIStyles)
import ICYMIContext from "ICYMIContext" /* 18709 */;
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
