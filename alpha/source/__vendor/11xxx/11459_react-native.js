// Module ID: 11459
// Function ID: 11460
// Name: react-native
// Dependencies: [11460]
// Exports: isKnownType

// Module 11459 (react-native)
import react_native from "react-native" /* 11460 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
