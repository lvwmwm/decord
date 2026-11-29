// Module ID: 10705
// Function ID: 10706
// Name: react-native
// Dependencies: [10706]
// Exports: isKnownType

// Module 10705 (react-native)
import react_native from "react-native" /* 10706 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
