// Module ID: 11019
// Function ID: 11020
// Name: react-native
// Dependencies: [11020]
// Exports: isKnownType

// Module 11019 (react-native)
import react_native from "react-native" /* 11020 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
