// Module ID: 7827
// Function ID: 7828
// Name: BottomSheetScrollRestoration
// Dependencies: [2]
// Exports: createBottomSheetScrollRestoration, getScrollOffsetAfterShrinking

// Module 7827 (BottomSheetScrollRestoration)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("design/components/Sheet/native/BottomSheetScrollRestoration.tsx");

export function getScrollOffsetAfterShrinking(arg0) {
  let contentHeight;
  let nextViewportHeight;
  let offsetBeforeGrowing;
  let viewportHeight;
  ({ offsetBeforeGrowing, viewportHeight, nextViewportHeight, contentHeight } = arg0);
  if (nextViewportHeight >= viewportHeight) {
    return null;
  } else {
    let bound1;
    const _Math = Math;
    const bound = Math.max(contentHeight - nextViewportHeight, 0);
    if (null != offsetBeforeGrowing) {
      const _Math2 = Math;
      const _Math3 = Math;
      bound1 = Math.min(Math.max(offsetBeforeGrowing, 0), bound);
    } else {
      bound1 = null;
      if (tmp + viewportHeight >= contentHeight - 1) {
        bound1 = bound;
      }
    }
    return bound1;
  }
}
export function createBottomSheetScrollRestoration() {
  function restoreAfterShrinking(c2) {
    const tmp2 = null != c1 && null == c8;
    if (tmp2) {
      let tmp5 = tmp < c1;
      if (tmp5) {
        const _Math = Math;
        tmp5 = Math.abs(bound1 - tmp) < 1;
      }
      let tmp8 = !tmp5;
      if (tmp8) {
        const _Math2 = Math;
        tmp8 = Math.abs(bound1 - c1) >= 1;
      }
      if (tmp8) {
        c1 = null;
      }
    }
    let tmp16 = null;
    if (c2 < c2) {
      const _Math3 = Math;
      const bound = Math.max(tmp15 - tmp14, 0);
      if (null != c1) {
        const _Math4 = Math;
        const _Math5 = Math;
        bound1 = Math.min(Math.max(tmp13, 0), bound);
      } else {
        bound1 = null;
        if (tmp12 + c2 >= c3 - 1) {
          bound1 = bound;
        }
      }
      tmp16 = bound1;
    }
    closure_5 = null;
    closure_7 = null;
    if (null != tmp16) {
      if (null != c1) {
        if (c8 == null) {
          c8 = tmp;
        }
      }
      const tmp23 = null == c8 || tmp16 <= c8;
      if (tmp23) {
        c1 = null;
        c8 = null;
      }
      bound1 = tmp16;
    }
    return tmp16;
  }
  let bound1 = 0;
  let c1 = null;
  let c2 = 0;
  let c3 = 0;
  let c4 = true;
  let closure_5 = null;
  let closure_6 = Infinity;
  let closure_7 = null;
  let c8 = null;
  return {
    handleSheetRise() {
      if (null == c1) {
        c1 = bound1;
        closure_6 = Infinity;
        const tmp2 = null != bound1 && c3 > 0 && c2 > 0;
        if (tmp2) {
          const _Math = Math;
          const _Math2 = Math;
          closure_6 = Math.min(closure_6, Math.max(c3 - c2, 0));
        }
      }
      c8 = null;
      closure_5 = c2;
      closure_7 = null;
    },
    handleSheetAtStartHeightChange(arg0) {
      c4 = arg0;
      let tmp = null;
      if (arg0) {
        tmp = null;
        if (null != closure_7) {
          tmp = restoreAfterShrinking(closure_7);
        }
      }
      return tmp;
    },
    handleScroll(arg0) {
      bound1 = arg0;
      let tmp = null != c8;
      if (tmp) {
        const _Math = Math;
        tmp = Math.abs(arg0 - c8) >= 1;
      }
      if (tmp) {
        c1 = null;
        c8 = null;
      }
    },
    handleUserScrollStart() {
      c1 = null;
      c8 = null;
    },
    handleContentHeightChange(arg0) {
      c3 = arg0;
      const tmp = null != c1 && c3 > 0 && c2 > 0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        closure_6 = Math.min(closure_6, Math.max(c3 - c2, 0));
      }
    },
    handleViewportHeightChange(height) {
      let tmp2 = null;
      if (Math.abs(height - c2) >= 1) {
        c2 = height;
        let tmp3 = null;
        if (0 !== c2) {
          let tmp8;
          if (height > c2) {
            const tmp12 = null != c1 && c3 > 0 && c2 > 0;
            if (tmp12) {
              const _Math = Math;
              const _Math2 = Math;
              closure_6 = Math.min(closure_6, Math.max(c3 - c2, 0));
            }
            tmp8 = null;
            const tmp19 = null != closure_7 && height >= closure_7;
            if (tmp19) {
              closure_7 = null;
              tmp8 = null;
            }
          } else {
            const tmp4 = c4;
            if (tmp4) {
              tmp8 = restoreAfterShrinking(tmp);
            } else {
              tmp8 = null;
              const tmp6 = null != closure_5 && height < closure_5 + 1;
              if (tmp6) {
                tmp8 = null;
                if (closure_7 == null) {
                  closure_7 = tmp;
                  tmp8 = null;
                }
              }
            }
          }
          tmp3 = tmp8;
        }
        tmp2 = tmp3;
      }
      return tmp2;
    }
  };
}
