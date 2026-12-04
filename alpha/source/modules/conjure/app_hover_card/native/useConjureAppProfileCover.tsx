// Module ID: 13694
// Function ID: 13695
// Name: useConjureAppProfileCover
// Dependencies: [32, 19, 2]
// Exports: default

// Module 13694 (useConjureAppProfileCover)
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/useConjureAppProfileCover.tsx");

export default function useConjureAppProfileCover(getCoverImageURL) {
  let closure_0;
  let first;
  [first, closure_0] = react.useState(null);
  let coverImageURL;
  if (getCoverImageURL != null) {
    coverImageURL = getCoverImageURL.getCoverImageURL(1024);
  }
  if (coverImageURL == null) {
    coverImageURL = null;
  }
  let tmp4 = null;
  if (coverImageURL !== first) {
    tmp4 = coverImageURL;
  }
  coverImageURL = tmp4;
  const items = [coverImageURL];
  const callback = obj.useCallback(() => closure_0(coverImageURL), items);
  const items1 = [tmp4, callback];
  return react.useMemo(() => ({ coverURL: coverImageURL, onCoverError }), items1);
};
