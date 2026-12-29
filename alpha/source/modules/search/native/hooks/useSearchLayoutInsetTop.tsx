// Module ID: 20246
// Function ID: 20247
// Name: useSearchLayoutInsetTop
// Dependencies: [1637, 2]
// Exports: default

// Module 20246 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
