// Module ID: 11465
// Function ID: 11466
// Name: react-native
// Dependencies: [11466]
// Exports: isKnownType

// Module 11465 (react-native)
import react_native from "react-native" /* 11466 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
