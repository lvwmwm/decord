// Module ID: 19773
// Function ID: 19774
// Name: useSearchLayoutInsetTop
// Dependencies: [1632, 2]
// Exports: default

// Module 19773 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1632 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
