// Module ID: 11115
// Function ID: 11116
// Name: react-native
// Dependencies: [11116]
// Exports: isKnownType

// Module 11115 (react-native)
import react_native from "react-native" /* 11116 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
