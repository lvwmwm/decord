// Module ID: 11105
// Function ID: 11106
// Name: react-native
// Dependencies: [11106]
// Exports: isKnownType

// Module 11105 (react-native)
import react_native from "react-native" /* 11106 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
