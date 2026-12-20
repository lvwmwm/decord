// Module ID: 15598
// Function ID: 15599
// Name: react-native
// Dependencies: [15599, 2]
// Exports: createZstdContextWeb, supportsZstd

// Module 15598 (react-native)
import react_nativeDefault from "react-native" /* 15599 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/gateway/GatewayZstdUtils.native.tsx");

export function supportsZstd() {
  const obj = react_nativeDefault;
  const constants = obj.getConstants();
  let flag;
  if (constants != null) {
    flag = constants.supportsZstd;
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export function createZstdContextWeb() {
  const error = new Error("Attempting to use createZstdContextWeb in a native context. Use MobileGatewayCompressionHandler instead.");
  throw error;
}
