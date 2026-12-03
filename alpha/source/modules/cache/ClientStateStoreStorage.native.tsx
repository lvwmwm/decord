// Module ID: 15837
// Function ID: 15838
// Name: react-native
// Dependencies: [15838, 2]
// Exports: setClientState

// Module 15837 (react-native)
import react_nativeDefault from "react-native" /* 15838 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/cache/ClientStateStoreStorage.native.tsx");

export function setClientState(arg0) {
  let str;
  const setClientState = react_nativeDefault.setClientState;
  react_nativeDefault;
  if (arg0 != null) {
    str = arg0.toString();
  }
  setClientState(str, undefined);
}
