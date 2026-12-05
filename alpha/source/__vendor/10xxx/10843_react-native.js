// Module ID: 10843
// Function ID: 10844
// Name: react-native
// Dependencies: [10844]
// Exports: isKnownType

// Module 10843 (react-native)
import react_native from "react-native" /* 10844 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
