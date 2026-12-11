// Module ID: 11006
// Function ID: 11007
// Name: react-native
// Dependencies: [11007]
// Exports: isKnownType

// Module 11006 (react-native)
import react_native from "react-native" /* 11007 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
