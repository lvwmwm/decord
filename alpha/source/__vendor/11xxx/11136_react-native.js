// Module ID: 11136
// Function ID: 11137
// Name: react-native
// Dependencies: [11137]
// Exports: isKnownType

// Module 11136 (react-native)
import react_native from "react-native" /* 11137 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
