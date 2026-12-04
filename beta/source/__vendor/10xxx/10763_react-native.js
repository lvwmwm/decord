// Module ID: 10763
// Function ID: 10764
// Name: react-native
// Dependencies: [10764]
// Exports: isKnownType

// Module 10763 (react-native)
import react_native from "react-native" /* 10764 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
