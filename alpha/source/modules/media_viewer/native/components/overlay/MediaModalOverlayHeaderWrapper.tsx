// Module ID: 8945
// Function ID: 8946
// Name: MediaModalOverlayHeaderWrapper
// Dependencies: [19, 17, 21, 5186, 6886, 1633, 2]
// Exports: MediaModalOverlayHeaderWrapper

// Module 8945 (MediaModalOverlayHeaderWrapper)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1633 */;
import NavigatorConstants from "NavigatorConstants" /* 6886 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_5 = createStyles.createStyles((paddingTop, arg1, arg2) => {
  const obj = { bar: { flexDirection: "row", alignItems: "center", height: NavigatorConstants.NAV_BAR_HEIGHT + paddingTop, paddingTop, paddingLeft: arg1 + 6, paddingRight: arg2 + 6 } };
  ({ flexDirection: "row", alignItems: "center", height: NavigatorConstants.NAV_BAR_HEIGHT + paddingTop, paddingTop, paddingLeft: arg1 + 6, paddingRight: arg2 + 6 });
  return obj;
});
const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/MediaModalOverlayHeaderWrapper.tsx");

export function MediaModalOverlayHeaderWrapper(arg0) {
  let children;
  let style;
  ({ children, style } = arg0);
  const rect = useSafeAreaInsetsDefault();
  const items = [closure_5(rect.top, rect.left, rect.right).bar, style];
  return <View style={items} pointerEvents="box-none">{children}</View>;
}
