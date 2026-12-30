// Module ID: 20271
// Function ID: 20272
// Name: useSearchLayoutInsetTop
// Dependencies: [1637, 2]
// Exports: default

// Module 20271 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
