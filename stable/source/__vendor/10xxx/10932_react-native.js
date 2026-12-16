// Module ID: 10932
// Function ID: 10933
// Name: react-native
// Dependencies: [10933]
// Exports: isKnownType

// Module 10932 (react-native)
import react_native from "react-native" /* 10933 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
