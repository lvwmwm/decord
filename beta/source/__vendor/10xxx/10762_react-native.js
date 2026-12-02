// Module ID: 10762
// Function ID: 10763
// Name: react-native
// Dependencies: [10763]
// Exports: isKnownType

// Module 10762 (react-native)
import react_native from "react-native" /* 10763 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
