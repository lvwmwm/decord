// Module ID: 20200
// Function ID: 20201
// Name: useSearchLayoutInsetTop
// Dependencies: [1637, 2]
// Exports: default

// Module 20200 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
