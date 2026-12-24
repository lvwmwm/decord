// Module ID: 12249
// Function ID: 12250
// Name: AppChannelIcon
// Dependencies: [19, 17, 21, 5398, 575, 11303, 11304, 12250, 6996, 2]
// Exports: default

// Module 12249 (AppChannelIcon)
import nativeDefault from "native" /* 575 */;
import AppsIcon from "AppsIcon" /* 6996 */;
import ConjureProjectIcon from "ConjureProjectIcon" /* 11303 */;
import useConjureProjectIcon from "useConjureProjectIcon" /* 11304 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 12250 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
({ StyleSheet: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let closure_7 = createStyles.createStyles((borderRadius) => {
  let obj2;
  const obj = { border: obj2, badge: size };
  obj2 = { borderRadius, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  size = { position: "absolute", bottom: -nativeDefault.space.PX_8, end: -nativeDefault.space.PX_8, width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, alignItems: "center", justifyContent: "center" };
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/app_channels/native/AppChannelIcon.tsx");

export default function AppChannelIcon(variant) {
  let radius;
  let num = 40;
  const application = variant.application;
  if ("sheet" !== variant.variant) {
    num = ConjureProjectIcon.PROJECT_TITLE_ICON_SIZE;
  }
  if ("sheet" === variant.variant) {
    radius = nativeDefault.radii.md;
  } else {
    const obj = useConjureProjectIcon;
    radius = obj.conjureProjectIconMetrics(num).radius;
  }
  const tmp8 = closure_7(radius);
  const children = [hasOwnProperty(ConjureAppSheetIconDefault, { application, size: num, radius }), , ];
  const obj2 = { style: tmp8.border };
  children[1] = hasOwnProperty(React3, obj2);
  let tmp11Result = null;
  const tmp9 = metroRequire;
  if ("sheet" === variant.variant) {
    const obj3 = { style: tmp8.badge, children: hasOwnProperty(AppsIcon.AppsIcon, { size: "xs", color: "icon-default" }) };
    tmp11Result = tmp11(tmp10, obj3);
  }
  children[2] = tmp11Result;
  return tmp9(React3, { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children });
};
