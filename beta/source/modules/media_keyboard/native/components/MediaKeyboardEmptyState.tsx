// Module ID: 11938
// Function ID: 11939
// Name: MediaKeyboardEmptyState
// Dependencies: [19, 17, 6745, 21, 5396, 575, 7159, 1662, 6119, 5923, 5937, 10943, 1114, 11939, 11933, 11940, 2]
// Exports: getMediaEmptyStateComponentOrNull

// Module 11938 (MediaKeyboardEmptyState)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import _mod1662 from "module_1662" /* 1662 */;
import Text_Text from "Text/Text" /* 5923 */;
import components_Button_Button from "components/Button/Button" /* 5937 */;
import FastImageDefault from "FastImage" /* 6119 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6745 */;
import BottomSheetModal from "BottomSheetModal" /* 7159 */;
import SettingsIcon from "SettingsIcon" /* 10943 */;
import CameraIcon from "CameraIcon" /* 11933 */;
import AssetRegistryDefault from "AssetRegistry" /* 11939 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 11940 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

const _modDef1662 = _mod1662;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
class MediaKeyboardEmptyState {
  constructor(arg0) {
    let actionIcon;
    let actionLabel;
    let actionPress;
    let animatedContainerHeight;
    let animatedPosition;
    let imageSource;
    let items2;
    let items3;
    let items4;
    let label;
    let tmp10;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    ({ actionIcon, actionLabel, actionPress, imageSource, label } = arg0);
    const tmp = closure_7();
    const obj = BottomSheetModal;
    const bottomSheetInternal = obj.useBottomSheetInternal();
    ({ animatedContainerHeight, animatedPosition } = bottomSheetInternal);
    const obj2 = _mod1662;
    const sharedValue = obj2.useSharedValue(0);
    const items = [closure_8, animatedContainerHeight, animatedPosition, sharedValue, 240];
    let c0;
    let c1;
    let c2;
    let c3;
    [tmp6, tmp7, tmp8, tmp9, tmp10] = items;
    const obj3 = _mod1662;
    class MediaKeyboardEmptyStateTsx1 {
      constructor() {
        const value = _undefined.get();
        const diff = value - _undefined2.get();
        const value2 = _undefined3.get();
        let display = "none";
        if (value2 > 0) {
          display = "none";
          if (diff >= value2 + c3) {
            display = "flex";
          }
        }
        return { display };
      }
    }
    const items1 = [tmp7, tmp8, tmp9, tmp10];
    MediaKeyboardEmptyStateTsx1.__closure = items1;
    MediaKeyboardEmptyStateTsx1.__workletHash = 354344232588;
    MediaKeyboardEmptyStateTsx1.__initData = tmp6;
    const obj4 = { style: items2, children: items3 };
    items2 = [, ];
    ({ container: arr3[0], stack: arr3[1] } = tmp);
    const animatedStyle = obj3.useAnimatedStyle(MediaKeyboardEmptyStateTsx1);
    const obj5 = { style: animatedStyle, children: hasOwnProperty(FastImageDefault, { source: imageSource }) };
    const View = _modDef1662.View;
    items3 = [hasOwnProperty(View, obj5), ];
    const obj6 = {
      style: tmp.stack,
      onLayout(nativeEvent) {
        return sharedValue.set(nativeEvent.nativeEvent.layout.height);
      },
      children: items4
    };
    items4 = [, ];
    const obj7 = { variant: "body-sm/semibold", color: "text-muted", style: tmp.label, children: label };
    items4[0] = hasOwnProperty(Text_Text.Text, obj7);
    items4[1] = hasOwnProperty(components_Button_Button.Button, { icon: actionIcon, size: "sm", text: actionLabel, onPress: actionPress });
    items3[1] = metroRequire(View2, obj6);
    return metroRequire(View2, obj4);
  }
}
const View2 = react_native.View;
const NativePermissionStatus = NativePermissionConstants.NativePermissionStatus;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, stack: obj3, label: { textAlign: "center" } };
obj2 = { marginHorizontal: nativeDefault.space.PX_8, marginVertical: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_16, alignItems: "center" };
const metroImportDefault = createStyles(obj);
let closure_8 = { code: "(function MediaKeyboardEmptyStateTsx1(){let[animatedContainerHeight,animatedPosition,contentHeight,FIXED_HEIGHT_WITH_ILLUSTRATION]=this.__closure;const sheetHeight=animatedContainerHeight.get()-animatedPosition.get();const height=contentHeight.get();return{display:height>0&&sheetHeight>=height+FIXED_HEIGHT_WITH_ILLUSTRATION?'flex':'none'};})" };
const result = size.fileFinishedImporting("modules/media_keyboard/native/components/MediaKeyboardEmptyState.tsx");

export default MediaKeyboardEmptyState;
export function getMediaEmptyStateComponentOrNull(photosEmpty) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let photoPermissionStatus;
  let showCameraButton;
  ({ photoPermissionStatus, showCameraButton } = photosEmpty);
  photosEmpty = photosEmpty.photosEmpty;
  if (showCameraButton === undefined) {
    showCameraButton = true;
  }
  const onPressPrivacySettings = photosEmpty.onPressPrivacySettings;
  if (photoPermissionStatus !== NativePermissionStatus.DENIED) {
    if (photoPermissionStatus !== NativePermissionStatus.RESTRICTED) {
      if (photosEmpty) {
        if (photoPermissionStatus === NativePermissionStatus.LIMITED) {
          const obj2 = { actionIcon: hasOwnProperty(SettingsIcon.SettingsIcon, { color: "white", size: "sm" }), actionLabel: intl3.string(intl7.t.JuXTi6), actionPress: tmp2, imageSource: AssetRegistryDefault, label: intl4.string(intl7.t["5g7NcN"]) };
          intl3 = intl7.intl;
          intl4 = intl7.intl;
          return hasOwnProperty(MediaKeyboardEmptyState, obj2);
        } else if (showCameraButton) {
          const obj = { actionIcon: hasOwnProperty(CameraIcon.CameraIcon, { color: "white", size: "sm" }), actionLabel: intl.string(intl7.t.tpoWUd), actionPress: tmp, imageSource: AssetRegistryDefault2, label: intl2.string(intl7.t.YOvRBZ) };
          intl = intl7.intl;
          intl2 = intl7.intl;
          return hasOwnProperty(MediaKeyboardEmptyState, obj);
        }
      }
    }
  }
  const obj3 = { actionIcon: hasOwnProperty(SettingsIcon.SettingsIcon, { color: "white", size: "sm" }), actionLabel: intl5.string(intl7.t["457oeG"]), actionPress: onPressPrivacySettings, imageSource: AssetRegistryDefault, label: intl6.string(intl7.t["8p9jGu"]) };
  intl5 = intl7.intl;
  intl6 = intl7.intl;
  return hasOwnProperty(MediaKeyboardEmptyState, obj3);
}
