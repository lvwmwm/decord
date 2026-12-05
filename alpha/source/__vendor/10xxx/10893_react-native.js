// Module ID: 10893
// Function ID: 10894
// Name: react-native
// Dependencies: [10894]
// Exports: isKnownType

// Module 10893 (react-native)
import react_native from "react-native" /* 10894 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
