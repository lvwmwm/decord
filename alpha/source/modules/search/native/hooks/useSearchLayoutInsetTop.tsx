// Module ID: 20029
// Function ID: 20030
// Name: useSearchLayoutInsetTop
// Dependencies: [1636, 2]
// Exports: default

// Module 20029 (useSearchLayoutInsetTop)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchLayoutInsetTop.tsx");

export default function useSearchLayoutInsetTop() {
  return useSafeAreaInsetsDefault().top + 8;
};
