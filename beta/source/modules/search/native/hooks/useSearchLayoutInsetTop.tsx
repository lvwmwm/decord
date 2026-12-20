// Module ID: 19867
// Function ID: 19868
// Name: useSearchLayoutInsetTop
// Dependencies: [1634, 2]
// Exports: default

// Module 19867 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
