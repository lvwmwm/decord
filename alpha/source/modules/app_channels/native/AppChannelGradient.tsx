// Module ID: 19577
// Function ID: 19578
// Name: AppChannelGradient
// Dependencies: [19, 17, 21, 5398, 575, 1637, 5916, 10819, 2]
// Exports: default

// Module 19577 (AppChannelGradient)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import useToken from "useToken" /* 5916 */;
import ThemedGradientDefault from "ThemedGradient" /* 10819 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ StyleSheet: c3, View: closure_4 } = react_native);
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles((top) => {
  let obj2;
  const obj = { pane: obj2 };
  obj2 = { top, borderTopLeftRadius: nativeDefault.modules.mobile.CHANNEL_DRAWER_CORNER_RADIUS, overflow: "hidden" };
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  return obj;
});
const result = size.fileFinishedImporting("modules/app_channels/native/AppChannelGradient.tsx");

export default function AppChannelGradient(framed) {
  let flag = framed.framed;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_6(useSafeAreaInsetsDefault().top);
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.TEXT_SUBTLE);
  const tmp4 = jsx(ThemedGradientDefault, { absolute: true, mix: true, contrastColor: token });
  let tmp3Result = tmp4;
  const tmp3 = jsx;
  if (flag) {
    const obj2 = { pointerEvents: "none", style: tmp.pane, children: tmp4 };
    tmp3Result = tmp3(React3, obj2);
  }
  return tmp3Result;
};
