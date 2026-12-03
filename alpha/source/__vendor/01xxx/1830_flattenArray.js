// Module ID: 1830
// Function ID: 1831
// Name: flattenArray
// Dependencies: []
// Exports: filterStyles, flattenArray, has

// Module 1830 (flattenArray)

export function flattenArray(style) {
  const f125501 = (arr) => {
    if (Array.isArray(arr)) {
      if (typeof _flattenArray === "function") {
        const item = arr.forEach(f125501);
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else {
      items.push(arr);
    }
  };
  if (Array.isArray(style)) {
    const items = [];
    function _flattenArray(arg0) {

    }
    let item = style.forEach(f125501);
    return items;
  } else {
    const items1 = [style];
    return items1;
  }
}
export const has = (arg0, fn) => {
  let tmp = typeof fn === "function" || typeof fn === "object";
  if (tmp) {
    tmp = null != fn && arg0 in fn;
    const tmp3 = null != fn && arg0 in fn;
  }
  return tmp;
};
export function filterStyles(arr) {
  let reduced;
  const obj = { animatedStyles: null, cssStyle: null };
  const items = [];
  if (arr) {
    obj.animatedStyles = items;
    reduced = arr.reduce((acc, viewDescriptors) => {
      let animatedStyles;
      let cssStyle;
      let cssStyle2;
      ({ animatedStyles, cssStyle } = acc);
      viewDescriptors = undefined;
      if (viewDescriptors != null) {
        viewDescriptors = viewDescriptors.viewDescriptors;
      }
      if (viewDescriptors) {
        animatedStyles.push(viewDescriptors);
        cssStyle2 = cssStyle;
      } else {
        cssStyle2 = {};
        const merged = Object.assign(cssStyle);
        const merged1 = Object.assign(viewDescriptors);
      }
      return { animatedStyles, cssStyle: cssStyle2 };
    }, obj);
  } else {
    obj.animatedStyles = items;
    reduced = obj;
  }
  return reduced;
}
