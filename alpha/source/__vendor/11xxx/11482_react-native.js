// Module ID: 11482
// Function ID: 11483
// Name: react-native
// Dependencies: [11483]
// Exports: isKnownType

// Module 11482 (react-native)
import react_native from "react-native" /* 11483 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
