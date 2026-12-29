// Module ID: 11464
// Function ID: 11465
// Name: react-native
// Dependencies: [11465]
// Exports: isKnownType

// Module 11464 (react-native)
import react_native from "react-native" /* 11465 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
