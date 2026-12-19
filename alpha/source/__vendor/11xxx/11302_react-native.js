// Module ID: 11302
// Function ID: 11303
// Name: react-native
// Dependencies: [11303]
// Exports: isKnownType

// Module 11302 (react-native)
import react_native from "react-native" /* 11303 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
