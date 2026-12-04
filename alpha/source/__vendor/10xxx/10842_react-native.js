// Module ID: 10842
// Function ID: 10843
// Name: react-native
// Dependencies: [10843]
// Exports: isKnownType

// Module 10842 (react-native)
import react_native from "react-native" /* 10843 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
