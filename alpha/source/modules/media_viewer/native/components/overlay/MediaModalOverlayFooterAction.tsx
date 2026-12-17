// Module ID: 14919
// Function ID: 14920
// Name: MediaModalOverlayFooterAction
// Dependencies: [19, 17, 21, 5315, 575, 9031, 7710, 1382, 5832, 14912, 5860, 2]
// Exports: MediaModalOverlayFooterAction

// Module 14919 (MediaModalOverlayFooterAction)
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import VisualEffectViewDefault from "VisualEffectView" /* 5832 */;
import components_Button_Button from "components/Button/Button" /* 5860 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7710 */;
import useMediaViewerSyncer from "useMediaViewerSyncer" /* 9031 */;
import MediaViewerThumbnailsDefault from "MediaViewerThumbnails" /* 14912 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
({ StyleSheet: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, buttonContainer: obj3 };
obj2 = { paddingTop: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/MediaModalOverlayFooterAction.tsx");

export function MediaModalOverlayFooterAction(arg0) {
  let footerAction;
  let items1;
  let obj6;
  let sliderElement;
  let syncer;
  let tmp5Result;
  ({ footerAction, sliderElement, syncer } = arg0);
  const tmp = closure_8();
  const obj = useMediaViewerSyncer;
  const hasThumbnails = obj.useHasThumbnails(syncer);
  const rect = { bottom: true, left: true, right: true, style: tmp.container, children: items1 };
  const SafeAreaPaddingView = common_SafeAreaView.SafeAreaPaddingView;
  if (null != sliderElement) {
    const tmp2Result = PlatformUtils;
    let isIOSResult = tmp2Result.isIOS();
    const tmp7 = metroRequire;
    if (isIOSResult) {
      const obj2 = { blurTheme: "dark", style: absoluteFill.absoluteFill };
      isIOSResult = hasOwnProperty(VisualEffectViewDefault, obj2);
    }
    const items = [isIOSResult, sliderElement, ];
    let tmp12 = null;
    if (hasThumbnails) {
      const obj3 = { syncer };
      tmp12 = hasOwnProperty(MediaViewerThumbnailsDefault, obj3);
    }
    const obj4 = { children: items };
    items[2] = tmp12;
    tmp5Result = tmp5(tmp7, obj4);
  } else {
    tmp5Result = null;
  }
  items1 = [tmp5Result, ];
  const obj5 = { style: tmp.buttonContainer, children: hasOwnProperty(components_Button_Button.Button, obj6) };
  obj6 = { size: "lg", text: footerAction.text, onPress: footerAction.onPress };
  items1[1] = hasOwnProperty(React3, obj5);
  return metroImportDefault(SafeAreaPaddingView, rect);
}
