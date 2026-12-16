// Module ID: 19993
// Function ID: 19994
// Name: useSearchLayoutInsetTop
// Dependencies: [1635, 2]
// Exports: default

// Module 19993 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1635 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
