// Module ID: 11408
// Function ID: 11409
// Name: react-native
// Dependencies: [11409]
// Exports: isKnownType

// Module 11408 (react-native)
import react_native from "react-native" /* 11409 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
