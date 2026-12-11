// Module ID: 16115
// Function ID: 16116
// Name: react-native
// Dependencies: [16116, 2]
// Exports: setClientState

// Module 16115 (react-native)
import react_nativeDefault from "react-native" /* 16116 */;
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
