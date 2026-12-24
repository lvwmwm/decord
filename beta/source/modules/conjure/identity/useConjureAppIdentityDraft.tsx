// Module ID: 11062
// Function ID: 11063
// Name: useConjureAppIdentityDraft
// Dependencies: [32, 19, 11063, 7982, 2]
// Exports: default

// Module 11062 (useConjureAppIdentityDraft)
import ConjureActionCreators from "ConjureActionCreators" /* 7982 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let image;

let _slicedToArray = _slicedToArray_mod;
let result = size.fileFinishedImporting("modules/conjure/identity/useConjureAppIdentityDraft.tsx");

export default function useConjureAppIdentityDraft(arg0) {
  let _undefined;
  let callback6;
  let closure_3;
  let closure_6;
  let first;
  let first1;
  let screenshot;
  let str;
  let tmp13;
  let closure_0 = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  first = undefined;
  _slicedToArray = undefined;
  let iconURL;
  first1 = undefined;
  closure_6 = undefined;
  let trimmed1;
  let closure_10;
  let closure_11;
  let description;
  let tmp = flag(first[2])(arg0);
  let obj = iconURL;
  const items = [arg0, flag];
  const effect = iconURL.useEffect(() => {
    const tmp = flag;
    if (tmp) {
      const obj = ConjureActionCreators;
      const result = obj.refreshPreviewApplication(closure_0);
      result.catch(() => {

      });
    }
  }, items);
  [first, _slicedToArray] = iconURL.useState(null);
  iconURL = tmp.iconURL;
  const items1 = [iconURL];
  const callback = iconURL.useCallback((image) => {
    const obj = { image };
    return closure_3(obj);
  }, []);
  const callback1 = iconURL.useCallback(() => {
    let obj = null;
    const tmp = closure_3;
    if (null != iconURL) {
      obj = { image: null };
    }
    return tmp(obj);
  }, items1);
  [first1, closure_6] = iconURL.useState(null);
  const callback2 = iconURL.useCallback((image) => {
    const obj = { image, screenshot: false };
    return closure_6(obj);
  }, []);
  const coverURL = tmp.coverURL;
  const items2 = [coverURL];
  const callback3 = iconURL.useCallback((image) => {
    const obj = { image, screenshot: true };
    return closure_6(obj);
  }, []);
  const callback4 = iconURL.useCallback(() => {
    let obj = null;
    const tmp = closure_6;
    if (null != coverURL) {
      obj = { image: null, screenshot: false };
    }
    return tmp(obj);
  }, items2);
  [str, tmp13] = iconURL.useState(null);
  let c8 = tmp13;
  _slicedToArray(iconURL.useState(null), 2);
  const str2 = _slicedToArray(iconURL.useState(tmp.description), 2)[0];
  if (str2 !== tmp.description) {
    tmp15(tmp.description);
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (trimmed === str2.trim()) {
      tmp13(null);
    }
  }
  trimmed1 = str.trim();
  let tmp20 = null;
  const str3 = tmp.description;
  if (trimmed1 !== str3.trim()) {
    tmp20 = trimmed1;
  }
  trimmed1 = tmp20;
  let tmp21 = null != first;
  if (tmp21) {
    tmp21 = null != first.image || null != tmp.iconURL;
  }
  closure_10 = tmp21;
  let tmp23 = null != first1;
  if (tmp23) {
    tmp23 = null != first1.image || null != tmp.coverURL;
  }
  closure_11 = tmp23;
  const items3 = [tmp21, first, tmp20, tmp23, first1];
  description = tmp.description;
  const items4 = [description];
  const memo = obj.useMemo(() => {
    let obj;
    let obj5;
    let obj7;
    const tmp = closure_10;
    if (tmp) {
      obj = { icon: first.image };
      const obj2 = { icon: first.image };
    } else {
      obj = {};
    }
    const obj3 = {};
    const merged = Object.assign(obj);
    if (null != trimmed1) {
      obj5 = { description: tmp4 };
      const obj4 = { description: tmp4 };
    } else {
      obj5 = {};
    }
    const merged1 = Object.assign(obj5);
    const tmp6 = closure_11;
    if (tmp6) {
      obj7 = { cover_image: first1.image };
      const obj6 = { cover_image: first1.image };
    } else {
      obj7 = {};
    }
    const merged2 = Object.assign(obj7);
    return obj3;
  }, items3);
  const callback5 = obj.useCallback((arg0) => {
    let tmp2 = null;
    const tmp = c8;
    if (arg0 !== description) {
      tmp2 = arg0;
    }
    return tmp(tmp2);
  }, items4);
  let obj2 = { iconURL: null != first ? first.image : tmp.iconURL, setIcon: callback, clearIcon: callback1, description: str, setDescription: callback5, coverURL: null != first1 ? first1.image : tmp.coverURL, setCover: callback2, setScreenshotCover: callback3, clearCover: callback4, coverFromScreenshot: true === screenshot, changes: memo, changed: tmp21, commit: callback6 };
  screenshot = undefined;
  callback6 = obj.useCallback((arg0) => {
    closure_0 = arg0;
    const tmp = closure_3((image) => {
      let tmp2 = null;
      if (null != closure_0) {
        if (!("icon" in closure_0)) {
          tmp2 = image;
        } else {
          image = undefined;
          if (image != null) {
            image = image.image;
          }
          tmp2 = null;
        }
      }
      return tmp2;
    });
    let tmp2 = closure_6((image) => {
      let tmp2 = null;
      if (null != closure_0) {
        if (!("cover_image" in closure_0)) {
          tmp2 = image;
        } else {
          image = undefined;
          if (image != null) {
            image = image.image;
          }
          tmp2 = null;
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
  if (first1 != null) {
    screenshot = first1.screenshot;
  }
  if (!tmp21) {
    tmp21 = null != tmp20;
  }
  if (!tmp21) {
    tmp21 = tmp23;
  }
  return obj2;
};
