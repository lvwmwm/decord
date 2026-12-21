// Module ID: 11345
// Function ID: 11346
// Name: react-native
// Dependencies: [11346]
// Exports: isKnownType

// Module 11345 (react-native)
import react_native from "react-native" /* 11346 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
