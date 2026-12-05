// Module ID: 19843
// Function ID: 19844
// Name: useSearchLayoutInsetTop
// Dependencies: [1633, 2]
// Exports: default

// Module 19843 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1633 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
