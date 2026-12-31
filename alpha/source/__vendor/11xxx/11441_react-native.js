// Module ID: 11441
// Function ID: 11442
// Name: react-native
// Dependencies: [11442]
// Exports: isKnownType

// Module 11441 (react-native)
import react_native from "react-native" /* 11442 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
