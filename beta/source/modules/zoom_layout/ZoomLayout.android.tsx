// Module ID: 14299
// Function ID: 14300
// Name: ZoomLayout
// Dependencies: [19, 21, 14300, 2]
// Exports: default

// Module 14299 (ZoomLayout)
import Fragment from "Fragment" /* 21 */;
import ZoomLayoutNativeComponentDefault from "ZoomLayoutNativeComponent" /* 14300 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/zoom_layout/ZoomLayout.android.tsx");

export default function ZoomLayout(ref) {
  ref = ref.ref;
  const merged = Object.assign(ref, Object.assign({ ref: 0 }));
  const ref1 = react.useRef(null);
  const imperativeHandle = react.useImperativeHandle(ref, () => {
    let ref;
    let obj = {
      unzoom() {
        let obj = arg0;
        if (arg0 === undefined) {
          obj = {};
        }
        let flag = obj.animated;
        if (flag === undefined) {
          flag = true;
        }
        if (null != ref.current) {
          const Commands = ref1(dependencyMap[2]).Commands;
          Commands.unzoom(tmp.current, flag);
        }
      }
    };
    return obj;
  });
  ZoomLayoutNativeComponentDefault;
  const merged1 = Object.assign(merged);
  return <tmp4 ref={ref1} />;
};
