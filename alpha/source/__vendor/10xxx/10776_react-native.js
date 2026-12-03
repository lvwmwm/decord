// Module ID: 10776
// Function ID: 10777
// Name: react-native
// Dependencies: [10777]
// Exports: isKnownType

// Module 10776 (react-native)
import react_native from "react-native" /* 10777 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
