// Module ID: 16499
// Function ID: 16500
// Name: useCollectiblesPurchasesLoadFailedToast
// Dependencies: [19, 5915, 2]
// Exports: default

// Module 16499 (useCollectiblesPurchasesLoadFailedToast)
import ToastUtils from "ToastUtils" /* 5915 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/collectibles/native/useCollectiblesPurchasesLoadFailedToast.tsx");

export default function useCollectiblesPurchasesLoadFailedToast(arg0) {
  const current = tmp;
  const ref = react.useRef(tmp);
  const items = [tmp];
  const effect = react.useEffect(() => {
    const tmp2 = current && !ref.current;
    if (tmp2) {
      const obj = ToastUtils;
      const result = obj.presentCollectiblesPurchasesLoadFailed();
    }
    ref.current = current;
  }, items);
};
