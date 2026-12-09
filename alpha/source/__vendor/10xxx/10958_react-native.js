// Module ID: 10958
// Function ID: 10959
// Name: react-native
// Dependencies: [10959]
// Exports: isKnownType

// Module 10958 (react-native)
import react_native from "react-native" /* 10959 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
