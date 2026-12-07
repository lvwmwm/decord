// Module ID: 10930
// Function ID: 10931
// Name: react-native
// Dependencies: [10931]
// Exports: isKnownType

// Module 10930 (react-native)
import react_native from "react-native" /* 10931 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
