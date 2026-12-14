// Module ID: 11026
// Function ID: 11027
// Name: react-native
// Dependencies: [11027]
// Exports: isKnownType

// Module 11026 (react-native)
import react_native from "react-native" /* 11027 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
