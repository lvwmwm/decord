// Module ID: 19998
// Function ID: 19999
// Name: useSearchLayoutInsetTop
// Dependencies: [1635, 2]
// Exports: default

// Module 19998 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1635 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
