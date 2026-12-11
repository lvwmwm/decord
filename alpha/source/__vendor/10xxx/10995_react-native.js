// Module ID: 10995
// Function ID: 10996
// Name: react-native
// Dependencies: [10996]
// Exports: isKnownType

// Module 10995 (react-native)
import react_native from "react-native" /* 10996 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
