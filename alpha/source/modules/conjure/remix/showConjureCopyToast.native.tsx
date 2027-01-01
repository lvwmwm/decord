// Module ID: 11345
// Function ID: 11346
// Name: showConjureCopyToast
// Dependencies: [6118, 2]
// Exports: showConjureCopyToast

// Module 11345 (showConjureCopyToast)
import toastUtils from "toastUtils" /* 6118 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/remix/showConjureCopyToast.native.tsx");

export function showConjureCopyToast(arg0) {
  const obj = toastUtils;
  obj.showToast(arg0);
}
