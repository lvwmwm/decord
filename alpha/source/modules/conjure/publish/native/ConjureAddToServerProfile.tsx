// Module ID: 19552
// Function ID: 19553
// Name: ConjureAddToServerProfile
// Dependencies: [19, 17, 21, 5396, 575, 5923, 6114, 11139, 1114, 4497, 6119, 10245, 7022, 11156, 11144, 9430, 5551, 2]
// Exports: default

// Module 19552 (ConjureAddToServerProfile)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5551 */;
import Text_Text from "Text/Text" /* 5923 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6114 */;
import FastImageDefault from "FastImage" /* 6119 */;
import Card_Card from "Card/Card" /* 7022 */;
import ConjureNativeCardSurface from "ConjureNativeCardSurface" /* 11156 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let size;
function showImageError(text) {
  if (null != text) {
    const obj2 = { text, variant: "critical" };
    const obj = ToastActionCreatorsDefault;
    obj.open("CONJURE_PUBLISH_SHEET_ERROR", obj2);
  }
}
function ProfileImage(cover) {
  let editable;
  let obj4;
  let obj5;
  let onChange;
  let onConjure;
  let flag = cover.cover;
  if (flag === undefined) {
    flag = false;
  }
  const url = cover.url;
  const disabled = cover.disabled;
  let accessibilityLabel;
  ({ editable, onChange, onConjure } = cover);
  const tmp = closure_7();
  const tile = tmp;
  const tmp2 = flag;
  let tmp3 = disabled;
  const tmp4 = flag(disabled[7]);
  let intl = flag(disabled[8]).intl;
  let tmp7 = flag ? tmp.cover : tmp.icon;
  const style = tmp7;
  if (editable) {
    const intl2 = tmp2(tmp3[8]).intl;
    const string = intl2.string;
    const tmp5Result = url(tmp3[9]);
    accessibilityLabel = string(flag ? tmp5Result.kk9GNC : tmp5Result["5dLHWp"]);
    let obj2 = {
      items: tmp6,
      triggerOnTap: true,
      enabled: !disabled,
      keyboardShouldPersistTaps: "handled",
      children(ref) {
          let Card;
          let accessibilityActions;
          let intl;
          let items;
          let obj2;
          let obj4;
          let obj7;
          let onAccessibilityAction;
          let onPress;
          let tmp3;
          let tmpResult;
          ({ onPress, accessibilityActions, onAccessibilityAction } = ref);
          const obj = { ref: ref.ref, style, children: tmp3(Card, obj2) };
          obj2 = { variant: "secondary", border: "none", padding: "none", radius: ConjureNativeCardSurface.CONJURE_NATIVE_CARD_RADIUS, style: tile.tile, accessibilityLabel, accessibilityActions, onAccessibilityAction, accessibilityHint: intl.string(intl5.t.X2x0MF), disabled, onPress, children: items };
          Card = Card_Card.Card;
          intl = intl5.intl;
          tmp3 = hasOwnProperty;
          const tmp7 = accessibilityLabel;
          if (null != url) {
            const obj3 = { source: obj4, style: tile.image, resizeMode: "cover", accessible: false };
            obj4 = { uri: tmp8 };
            tmpResult = tmp(FastImageDefault, obj3);
          } else {
            const obj5 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
            const ImagePlusIcon = tmp4(11144).ImagePlusIcon;
            tmpResult = tmp(ImagePlusIcon, obj5);
          }
          items = [tmpResult, ];
          let tmpResult2 = null;
          if (flag) {
            const obj6 = { style: tile.editCover, children: React3(Text_Text.Text, obj7) };
            obj7 = { variant: "footnote/semibold", color: "text-overlay-light", children: tmp7 };
            tmpResult2 = tmp(tmp2, obj6);
          }
          items[1] = tmpResult2;
          return React3(View, obj);
        }
    };
    let coverColumn;
    const tmp13 = style;
    const tmp14 = style(tmp2(tmp3[11]).ContextMenu, obj2);
    const tmp15 = tile;
    if (flag) {
      coverColumn = tmp.coverColumn;
    }
    let obj3 = { style: coverColumn, children: tmp14 };
    return tmp13(tmp15, obj3);
  } else {
    let tmp9Result = null;
    if (null != url) {
      let coverColumn1;
      const tmp10 = tile;
      if (flag) {
        coverColumn1 = tmp.coverColumn;
      }
      let obj = { style: coverColumn1, children: tmp9(tmp5(tmp3[10]), obj4) };
      obj4 = { source: obj5, style: tmp7, resizeMode: "cover", accessible: false };
      obj5 = { uri: url };
      tmp9Result = tmp9(tmp10, obj);
    }
    return tmp9Result;
  }
}
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { coverColumn: { alignSelf: "center", width: "100%", maxWidth: 400 }, cover: obj2, icon: size, tile: { overflow: "hidden", alignItems: "center", justifyContent: "center", height: "100%", width: "100%" }, image: { width: "100%", height: "100%" }, editCover: obj3, profile: obj4, text: obj5, name: obj6, description: obj7 };
obj2 = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md };
createStyles = createStyles.createStyles;
size = { alignSelf: "flex-start", width: nativeDefault.space.PX_48, height: nativeDefault.space.PX_48, borderRadius: nativeDefault.radii.md };
obj3 = { position: "absolute", bottom: nativeDefault.space.PX_8, start: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM, borderRadius: nativeDefault.radii.round, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
obj4 = { gap: nativeDefault.space.PX_16 };
obj5 = { gap: nativeDefault.space.PX_8 };
obj6 = { color: nativeDefault.colors.TEXT_STRONG, alignSelf: "stretch", padding: 0 };
const merged = Object.assign(Text_Text.TextStyleSheet["heading-lg/semibold"]);
obj7 = { color: nativeDefault.colors.TEXT_SUBTLE, alignSelf: "stretch", padding: 0 };
const merged1 = Object.assign(Text_Text.TextStyleSheet["body-sm/normal"]);
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerProfile.tsx");

export default function ConjureAddToServerProfile(arg0) {
  let closure_129_0;
  let editable;
  let identity;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items1;
  let onConjureCover;
  let onConjureIcon;
  let review;
  let saving;
  let tmp9;
  ({ review, onDescriptionSelectionChange: closure_129_0 } = arg0);
  ({ onConjureIcon, onConjureCover } = arg0);
  const tmp = closure_7();
  ({ identity, editable, saving } = review);
  const items = [, ];
  const obj = { cover: true, url: identity.coverURL, editable, disabled: saving, onChange: identity.setCover, onConjure: onConjureCover };
  items[0] = React3(ProfileImage, obj);
  const obj2 = { style: tmp.profile, children: items1 };
  items1 = [, ];
  const obj3 = { url: identity.iconURL, editable, disabled: saving, onChange: identity.setIcon, onConjure: onConjureIcon };
  items1[0] = React3(ProfileImage, obj3);
  const obj5 = { children: null };
  const obj4 = { style: tmp.text, children: hasOwnProperty(metroRequire, tmp9) };
  if (editable) {
    const obj6 = { style: tmp.name, accessibilityLabel: intl.string(_modDef4497.knevPu), placeholder: intl2.string(_modDef4497["BC/eIO"]), value: null, onChangeText: null, autoCorrect: false, spellCheck: false, maxLength: ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH, editable: !saving };
    const BottomSheetTextInput = tmp6(9430).BottomSheetTextInput;
    intl = tmp6(1114).intl;
    intl2 = tmp6(1114).intl;
    ({ name: obj8.value, setName: obj8.onChangeText } = review);
    const items2 = [React3(BottomSheetTextInput, obj6), , ];
    let tmp4Result = null;
    if (null != review.nameError) {
      const obj7 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: review.nameError };
      tmp4Result = tmp4(tmp6(5923).Text, obj7);
    }
    items2[1] = tmp4Result;
    const obj9 = {
      style: tmp.description,
      accessibilityLabel: intl3.string(_modDef4497.ynaGa1),
      placeholder: intl4.string(_modDef4497["I+3UTL"]),
      value: null,
      onChangeText: null,
      onSelectionChange(nativeEvent) {
          let tmpResult;
          if (closure_1_0 != null) {
            tmpResult = tmp(nativeEvent.nativeEvent.selection.end);
          }
          return tmpResult;
        },
      maxLength: ConjureProjectTypes.MAX_APP_DESCRIPTION_LENGTH,
      multiline: true,
      scrollEnabled: false,
      editable: !saving
    };
    const BottomSheetTextInput2 = tmp6(9430).BottomSheetTextInput;
    intl3 = tmp6(1114).intl;
    intl4 = tmp6(1114).intl;
    ({ description: obj10.value, setDescription: obj10.onChangeText } = identity);
    items2[2] = React3(BottomSheetTextInput2, obj9);
    obj5.children = items2;
    tmp9 = obj5;
  } else {
    const obj11 = { variant: "heading-lg/semibold", color: "text-strong", children: review.name };
    const items3 = [React3(Text_Text.Text, obj11), ];
    let tmp4Result2 = null;
    if ("" !== identity.description) {
      const obj21 = { variant: "body-sm/normal", color: "text-subtle", children: identity.description };
      tmp4Result2 = tmp4(tmp6(5923).Text, obj21);
    }
    items3[1] = tmp4Result2;
    obj5.children = items3;
    tmp9 = obj5;
  }
  const obj22 = { children: items };
  items1[1] = React3(View, obj4);
  items[1] = hasOwnProperty(View, obj2);
  return hasOwnProperty(metroRequire, obj22);
};
