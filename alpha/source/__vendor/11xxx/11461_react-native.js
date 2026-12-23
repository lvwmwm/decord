// Module ID: 11461
// Function ID: 11462
// Name: react-native
// Dependencies: [11462]
// Exports: isKnownType

// Module 11461 (react-native)
import react_native from "react-native" /* 11462 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
