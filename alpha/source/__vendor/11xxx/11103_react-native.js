// Module ID: 11103
// Function ID: 11104
// Name: react-native
// Dependencies: [11104]
// Exports: isKnownType

// Module 11103 (react-native)
import react_native from "react-native" /* 11104 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
