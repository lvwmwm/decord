// Module ID: 11522
// Function ID: 11523
// Name: ImageDescriptionEditor
// Dependencies: [32, 19, 17, 11523, 21, 5244, 575, 1500, 1506, 7353, 11524, 9089, 1113, 7455, 10693, 2]
// Exports: ImageDescriptionModal

// Module 11522 (ImageDescriptionEditor)
import nativeDefault from "native" /* 575 */;
import ModalStackNavigatorDefault from "ModalStackNavigator" /* 10693 */;
import AttachmentConstants from "AttachmentConstants" /* 11523 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, navigation;

let c10;
let c9;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let size;
class ImageDescriptionEditor {
  constructor(arg0) {
    let closure_2;
    let first;
    let height;
    let initialValue;
    let intl;
    let intl2;
    let items;
    let items3;
    let items4;
    let obj7;
    let obj9;
    let onSave;
    let source;
    let width;
    ({ source, initialValue, onSave } = arg0);
    let value;
    dependencyMap = undefined;
    navigation = undefined;
    let tmp = closure_11();
    ({ width, height } = source);
    let num = 1;
    const tmp4 = value(1500)({ ignoreKeyboard: true });
    if (null != width) {
      num = 1;
      if (null != height) {
        num = 1;
        if (0 !== width) {
          num = 1;
          if (0 !== height) {
            num = width / height;
          }
        }
      }
    }
    let obj = react;
    const useState = react.useState;
    if (initialValue == null) {
      initialValue = "";
    }
    const tmp5 = navigation(useState(initialValue), 2);
    value = tmp5[0];
    const tmp7 = tmp5[1];
    dependencyMap = obj.useRef(value);
    const ref = obj.useRef(null);
    const ref1 = obj.useRef(null);
    const obj2 = onSave(1506);
    navigation = obj2.useNavigation();
    const insets = tmp2(7353)({ includeKeyboardHeight: true }).insets;
    const obj3 = { insets, inputs: items, scrollViewRef: ref1 };
    items = [{ ref, offset: { type: "toBottom" } }];
    value(11524)(obj3);
    const items1 = [value];
    const effect = obj.useEffect(() => {
      closure_2.current = current;
    }, items1);
    const items2 = [onSave, navigation];
    const effect1 = obj.useEffect(() => {
      let obj = {
        headerRight(arg0) {
          const getRenderHeaderTextButton = onSave(ref[11]).getRenderHeaderTextButton;
          const tmp = onSave(ref[11]);
          const intl = onSave(ref[12]).intl;
          const obj = {};
          const renderHeaderTextButton = getRenderHeaderTextButton(intl.string(onSave(ref[12]).t["R3BPH+"]), () => {
            closure_1_0(ref.current);
          });
          const merged = Object.assign(arg0);
          return renderHeaderTextButton(obj);
        }
      };
      navigation.setOptions(obj);
    }, items2);
    const obj4 = { ref: ref1, style: tmp.contentContainer, contentContainerStyle: { padding: value(575).space.PX_16, paddingBottom: insets.bottom + value(575).space.PX_16 }, children: items4 };
    const obj6 = { style: tmp.imageContainer, children: closure_9(closure_6, obj7) };
    obj7 = { style: items3, source: { uri: source.uri } };
    items3 = [tmp.image, { aspectRatio: num, maxHeight: tmp4.height / 2 }];
    ({ padding: value(575).space.PX_16, paddingBottom: insets.bottom + value(575).space.PX_16 });
    items4 = [closure_9(closure_5, obj6), ];
    const obj8 = { ref, containerStyle: obj9, label: intl.string(onSave(1113).t.eOB2eR), placeholder: intl2.string(onSave(1113).t.RNH1jn), value, onChange: tmp7, placeholderTextColor: tmp.placeholderText.color, maxLength, autoFocus: true };
    obj9 = { paddingTop: value(575).space.PX_16 };
    const TextArea = onSave(7455).TextArea;
    intl = onSave(1113).intl;
    intl2 = onSave(1113).intl;
    items4[1] = closure_9(TextArea, obj8);
    return closure_10(closure_7, obj4);
  }
}
({ View: hasOwnProperty, Image: metroRequire, ScrollView: metroImportDefault } = react_native);
const metroImportAll = AttachmentConstants.MAX_ATTACHMENT_DESCRIPTION_LENGTH;
({ jsx: c9, jsxs: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { contentContainer: obj2, imageContainer: obj3, image: size, placeholderText: obj4 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { alignItems: "center", borderRadius: nativeDefault.radii.sm };
size = { width: "100%", resizeMode: "contain", height: "t", borderRadius: nativeDefault.radii.sm };
obj4 = { color: nativeDefault.colors.TEXT_MUTED };
const unpackModuleId = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/image_upload/native/ImageDescriptionEditor.tsx");

export default ImageDescriptionEditor;
export function ImageDescriptionModal(arg0) {
  let closure_0;
  let intl;
  _require = arg0;
  let obj = {
    screenKey: "addImageDescriptionModal",
    title: intl.string(require("intl").t["5S2AK+"]),
    render() {
      const obj = {};
      const merged = Object.assign(closure_0);
      return React4(ImageDescriptionEditor, obj);
    }
  };
  const tmp = ModalStackNavigatorDefault;
  intl = require("intl").intl;
  return closure_9(tmp, obj);
}
