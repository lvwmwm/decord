// Module ID: 11081
// Function ID: 11082
// Name: useConjureAppIdentityDraft
// Dependencies: [32, 19, 11082, 7990, 2]
// Exports: default

// Module 11081 (useConjureAppIdentityDraft)
import ConjureActionCreators from "ConjureActionCreators" /* 7990 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let image;

let _slicedToArray = _slicedToArray_mod;
let result = size.fileFinishedImporting("modules/conjure/identity/useConjureAppIdentityDraft.tsx");

export default function useConjureAppIdentityDraft(arg0) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let c7;
  let c8;
  let callback6;
  let closure_3;
  let closure_6;
  let first;
  let first1;
  let screenshot;
  let str;
  let tmp10;
  let tmp12;
  let tmp17;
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
  c7 = undefined;
  c8 = undefined;
  let trimmed1;
  let closure_12;
  let closure_13;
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
  [tmp10, c7] = iconURL.useState(false);
  _slicedToArray(iconURL.useState(false), 2);
  [tmp12, c8] = iconURL.useState(false);
  _slicedToArray(iconURL.useState(false), 2);
  const callback2 = iconURL.useCallback((image) => {
    _undefined(true);
    _undefined2(false);
    const obj = { image, screenshot: false };
    closure_6(obj);
  }, []);
  const coverURL = tmp.coverURL;
  const items2 = [coverURL];
  const callback3 = iconURL.useCallback((image) => {
    _undefined(true);
    _undefined2(false);
    const obj = { image, screenshot: true };
    closure_6(obj);
  }, []);
  const callback4 = iconURL.useCallback(() => {
    _undefined(true);
    _undefined2(true);
    let obj = null;
    const tmp3 = closure_6;
    if (null != coverURL) {
      obj = { image: null, screenshot: false };
    }
    tmp3(obj);
  }, items2);
  [str, tmp17] = iconURL.useState(null);
  let c10 = tmp17;
  _slicedToArray(iconURL.useState(null), 2);
  const str2 = _slicedToArray(iconURL.useState(tmp.description), 2)[0];
  if (str2 !== tmp.description) {
    tmp19(tmp.description);
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (trimmed === str2.trim()) {
      tmp17(null);
    }
  }
  if (str == null) {
    str = tmp.description;
  }
  trimmed1 = str.trim();
  let tmp24 = null;
  const str3 = tmp.description;
  if (trimmed1 !== str3.trim()) {
    tmp24 = trimmed1;
  }
  trimmed1 = tmp24;
  let tmp25 = null != first;
  if (tmp25) {
    tmp25 = null != first.image || null != tmp.iconURL;
  }
  closure_12 = tmp25;
  let tmp27 = null != first1;
  if (tmp27) {
    tmp27 = null != first1.image || null != tmp.coverURL;
  }
  closure_13 = tmp27;
  const items3 = [tmp25, first, tmp24, tmp27, first1];
  description = tmp.description;
  const items4 = [description];
  const memo = obj.useMemo(() => {
    let obj;
    let obj5;
    let obj7;
    const tmp = closure_12;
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
    const tmp6 = closure_13;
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
    const tmp = c10;
    if (arg0 !== description) {
      tmp2 = arg0;
    }
    return tmp(tmp2);
  }, items4);
  let obj2 = { iconURL: null != first ? first.image : tmp.iconURL, setIcon: callback, clearIcon: callback1, description: str, setDescription: callback5, coverURL: null != first1 ? first1.image : tmp.coverURL, setCover: callback2, setScreenshotCover: callback3, clearCover: callback4, coverFromScreenshot: true === screenshot, loaded: tmp.loaded, coverTouched: tmp10, coverClearedByUser: tmp12, changes: memo, changed: tmp25, commit: callback6 };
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
    let tmp3 = null == arg0;
    if (!tmp3) {
      tmp3 = "cover_image" in arg0;
    }
    if (tmp3) {
      _undefined2(false);
    }
    _undefined3((str) => {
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
  if (!tmp25) {
    tmp25 = null != tmp24;
  }
  if (!tmp25) {
    tmp25 = tmp27;
  }
  return obj2;
};
