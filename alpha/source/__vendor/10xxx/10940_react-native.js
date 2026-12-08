// Module ID: 10940
// Function ID: 10941
// Name: react-native
// Dependencies: [10941]
// Exports: isKnownType

// Module 10940 (react-native)
import react_native from "react-native" /* 10941 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
