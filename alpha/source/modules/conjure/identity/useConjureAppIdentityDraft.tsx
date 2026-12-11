// Module ID: 19058
// Function ID: 19059
// Name: useConjureAppIdentityDraft
// Dependencies: [32, 19, 19059, 7813, 2]
// Exports: default

// Module 19058 (useConjureAppIdentityDraft)
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let _slicedToArray = _slicedToArray_mod;
let result = size.fileFinishedImporting("modules/conjure/identity/useConjureAppIdentityDraft.tsx");

export default function useConjureAppIdentityDraft(arg0) {
  let _undefined;
  let closure_3;
  let closure_5;
  let first;
  let first1;
  let image;
  let screenshot;
  let str;
  let tmp11;
  let tmp5;
  let closure_0 = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  first = undefined;
  first1 = undefined;
  closure_5 = undefined;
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
  [first1, closure_5] = first1.useState(null);
  const callback = first1.useCallback((image) => {
    const obj = { image, screenshot: false };
    return closure_5(obj);
  }, []);
  const callback1 = first1.useCallback((image) => {
    const obj = { image, screenshot: true };
    return closure_5(obj);
  }, []);
  [str, tmp11] = first1.useState(null);
  let c6 = tmp11;
  _slicedToArray(first1.useState(null), 2);
  const str2 = _slicedToArray(first1.useState(tmp.description), 2)[0];
  if (str2 !== tmp.description) {
    tmp13(tmp.description);
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (trimmed === str2.trim()) {
      tmp11(null);
    }
  }
  let str3 = str;
  if (str == null) {
    str3 = tmp.description;
  }
  trimmed1 = str3.trim();
  let tmp18 = null;
  const str4 = tmp.description;
  if (trimmed1 !== str4.trim()) {
    tmp18 = trimmed1;
  }
  trimmed1 = tmp18;
  const items1 = [first, tmp18, first1];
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
      obj7 = { cover_image: tmp5.image };
      const obj6 = { cover_image: tmp5.image };
    } else {
      obj7 = {};
    }
    const merged2 = Object.assign(obj7);
    return obj3;
  }, items1);
  const callback2 = obj.useCallback((arg0) => {
    let tmp2 = null;
    const tmp = c6;
    if (arg0 !== description) {
      tmp2 = arg0;
    }
    return tmp(tmp2);
  }, items2);
  let iconURL = first;
  const callback3 = obj.useCallback((arg0) => {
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
    let tmp2 = closure_5((image) => {
      let tmp2 = null;
      if (null != closure_0) {
        image = undefined;
        if (image != null) {
          image = image.image;
        }
        tmp2 = null;
        if (image !== tmp.cover_image) {
          tmp2 = image;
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
  let obj2 = { iconURL, setIcon: tmp5, description: str3, setDescription: callback2, coverURL: image, setCover: callback, setScreenshotCover: callback1, coverFromScreenshot: true === screenshot, changes: memo, changed: null != first || null != tmp18 || null != first1, commit: callback3 };
  image = undefined;
  if (first1 != null) {
    image = first1.image;
  }
  if (image == null) {
    image = tmp.coverURL;
  }
  screenshot = undefined;
  if (first1 != null) {
    screenshot = first1.screenshot;
  }
  return obj2;
};
