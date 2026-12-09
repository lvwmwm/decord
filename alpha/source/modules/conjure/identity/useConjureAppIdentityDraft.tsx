// Module ID: 18986
// Function ID: 18987
// Name: useConjureAppIdentityDraft
// Dependencies: [32, 19, 18987, 7774, 2]
// Exports: default

// Module 18986 (useConjureAppIdentityDraft)
import ConjureActionCreators from "ConjureActionCreators" /* 7774 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let _slicedToArray = _slicedToArray_mod;
let result = size.fileFinishedImporting("modules/conjure/identity/useConjureAppIdentityDraft.tsx");

export default function useConjureAppIdentityDraft(arg0) {
  let _undefined;
  let closure_3;
  let coverURL;
  let first;
  let str;
  let tmp10;
  let tmp5;
  let closure_0 = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  first = undefined;
  let first1;
  let trimmed1;
  let description;
  let tmp = flag(first[2])(arg0);
  let obj = first1;
  const items = [arg0, flag];
  const effect = first1.useEffect(() => {
    const tmp = flag;
    if (tmp) {
      const obj = ConjureActionCreators;
      const result = obj.refreshPreviewApplication(closure_0);
      result.catch(() => {

      });
    }
  }, items);
  [first, tmp5] = first1.useState(null);
  _slicedToArray = tmp5;
  const tmp6 = _slicedToArray(first1.useState(null), 2);
  first1 = tmp6[0];
  let closure_5 = tmp8;
  [str, tmp10] = first1.useState(null);
  let c6 = tmp10;
  _slicedToArray(first1.useState(null), 2);
  const str2 = _slicedToArray(first1.useState(tmp.description), 2)[0];
  if (str2 !== tmp.description) {
    tmp12(tmp.description);
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (trimmed === str2.trim()) {
      tmp10(null);
    }
  }
  let str3 = str;
  if (str == null) {
    str3 = tmp.description;
  }
  trimmed1 = str3.trim();
  let tmp17 = null;
  const str4 = tmp.description;
  if (trimmed1 !== str4.trim()) {
    tmp17 = trimmed1;
  }
  trimmed1 = tmp17;
  const items1 = [first, tmp17, first1];
  description = tmp.description;
  const items2 = [description];
  const memo = obj.useMemo(() => {
    let obj;
    let obj5;
    let obj7;
    if (null != first) {
      obj = { icon: tmp };
      const obj2 = { icon: tmp };
    } else {
      obj = {};
    }
    const obj3 = {};
    const merged = Object.assign(obj);
    if (null != trimmed1) {
      obj5 = { description: tmp3 };
      const obj4 = { description: tmp3 };
    } else {
      obj5 = {};
    }
    const merged1 = Object.assign(obj5);
    if (null != first1) {
      obj7 = { cover_image: tmp5 };
      const obj6 = { cover_image: tmp5 };
    } else {
      obj7 = {};
    }
    const merged2 = Object.assign(obj7);
    return obj3;
  }, items1);
  const callback = obj.useCallback((arg0) => {
    let tmp2 = null;
    const tmp = c6;
    if (arg0 !== description) {
      tmp2 = arg0;
    }
    return tmp(tmp2);
  }, items2);
  let iconURL = first;
  const callback1 = obj.useCallback((arg0) => {
    closure_0 = arg0;
    const tmp = closure_3((arg0) => {
      let tmp2 = null;
      if (null != closure_0) {
        tmp2 = null;
        if (arg0 !== tmp.icon) {
          tmp2 = arg0;
        }
      }
      return tmp2;
    });
    let tmp2 = closure_5((arg0) => {
      let tmp2 = null;
      if (null != closure_0) {
        tmp2 = null;
        if (arg0 !== tmp.cover_image) {
          tmp2 = arg0;
        }
      }
      return tmp2;
    });
    _undefined((str) => {
      let tmp2 = null;
      if (null != closure_0) {
        let trimmed;
        if (str != null) {
          trimmed = str.trim();
        }
        tmp2 = null;
        if (trimmed !== tmp.description) {
          tmp2 = str;
        }
      }
      return tmp2;
    });
  }, []);
  if (first == null) {
    iconURL = tmp.iconURL;
  }
  let obj2 = { iconURL, setIcon: tmp5, description: str3, setDescription: callback, coverURL, setCover: tmp6[1], changes: memo, changed: null != first || null != tmp17 || null != first1, commit: callback1 };
  coverURL = first1;
  if (first1 == null) {
    coverURL = tmp.coverURL;
  }
  return obj2;
};
