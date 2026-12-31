// Module ID: 19677
// Function ID: 19678
// Name: ConjureAddToServerProfile
// Dependencies: [5, 32, 19, 17, 21, 5398, 575, 5926, 6117, 11168, 1114, 4499, 6122, 10249, 7025, 11186, 6868, 11173, 11151, 9434, 5553, 2]
// Exports: default

// Module 19677 (ConjureAddToServerProfile)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import Text_Text from "Text/Text" /* 5926 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import FastImageDefault from "FastImage" /* 6122 */;
import ActivityIndicator_ActivityIndicator from "ActivityIndicator/ActivityIndicator" /* 6868 */;
import Card_Card from "Card/Card" /* 7025 */;
import ConjureNativeCardSurface from "ConjureNativeCardSurface" /* 11186 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let c4, c5, importDefault;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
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
  let items;
  let loading;
  let obj5;
  let obj6;
  let onChange;
  let onConjure;
  let onRemove;
  let onScreenshot;
  let tmp14;
  let flag = cover.cover;
  if (flag === undefined) {
    flag = false;
  }
  const url = cover.url;
  const disabled = cover.disabled;
  ({ loading, editable } = cover);
  if (loading === undefined) {
    loading = false;
  }
  const notice = cover.notice;
  let accessibilityLabel;
  ({ onChange, onConjure, onScreenshot, onRemove } = cover);
  const tmp = closure_10();
  const tile = tmp;
  const tmp2 = flag;
  let tmp3 = disabled;
  const tmp4 = flag(disabled[9]);
  let intl = flag(disabled[10]).intl;
  let tmp7 = flag ? tmp.cover : tmp.icon;
  const style = tmp7;
  if (editable) {
    const intl2 = tmp2(tmp3[10]).intl;
    const string = intl2.string;
    const tmp5Result = url(tmp3[11]);
    accessibilityLabel = string(flag ? tmp5Result.kk9GNC : tmp5Result["5dLHWp"]);
    let obj2 = {
      items: tmp6,
      triggerOnTap: true,
      enabled: tmp14,
      keyboardShouldPersistTaps: "handled",
      children(ref) {
          let Card;
          let accessibilityActions;
          let intl;
          let items;
          let obj2;
          let obj4;
          let obj8;
          let onAccessibilityAction;
          let onPress;
          let tmp3;
          let tmpResult;
          ({ onPress, accessibilityActions, onAccessibilityAction } = ref);
          const obj = { ref: ref.ref, style, children: tmp3(Card, obj2) };
          obj2 = { variant: "secondary", border: "none", padding: "none", radius: ConjureNativeCardSurface.CONJURE_NATIVE_CARD_RADIUS, style: tile.tile, accessibilityLabel, accessibilityActions, onAccessibilityAction, accessibilityHint: intl.string(intl6.t.X2x0MF), disabled: disabled || loading, onPress, children: items };
          Card = Card_Card.Card;
          intl = intl6.intl;
          tmp3 = metroImportAll;
          const tmp7 = accessibilityLabel;
          if (null != url) {
            const obj3 = { source: obj4, style: tile.image, resizeMode: "cover", accessible: false };
            obj4 = { uri: url };
            tmpResult = tmp(FastImageDefault, obj3);
          } else {
            const tmp9 = loading;
            if (tmp9) {
              tmpResult = tmp(tmp4(6868).ActivityIndicator, {});
            } else {
              const obj5 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
              const ImagePlusIcon = tmp4(11173).ImagePlusIcon;
              tmpResult = tmp(ImagePlusIcon, obj5);
            }
          }
          items = [tmpResult, , ];
          let tmpResult3 = null;
          if (null != url) {
            tmpResult3 = null;
            if (loading) {
              const obj6 = { style: tile.coverBusy, children: metroImportDefault(ActivityIndicator_ActivityIndicator.ActivityIndicator, {}) };
              tmpResult3 = tmp(tmp2, obj6);
            }
          }
          items[1] = tmpResult3;
          let tmpResult4 = null;
          if (flag) {
            tmpResult4 = null;
            if (!loading) {
              const obj7 = { style: tile.editCover, children: metroImportDefault(Text_Text.Text, obj8) };
              obj8 = { variant: "footnote/semibold", color: "text-overlay-light", children: tmp7 };
              tmpResult4 = tmp(tmp2, obj7);
            }
          }
          items[2] = tmpResult4;
          return metroImportDefault(View, obj);
        }
    };
    tmp14 = !disabled;
    const ContextMenu = tmp2(tmp3[13]).ContextMenu;
    if (!disabled) {
      tmp14 = !loading;
    }
    let coverColumn;
    const tmp13Result = closure_7(ContextMenu, obj2);
    const tmp16 = closure_8;
    const tmp17 = accessibilityLabel;
    if (flag) {
      coverColumn = tmp.coverColumn;
    }
    let obj3 = { style: coverColumn, children: items };
    items = [tmp13Result, ];
    let tmp13Result2 = null;
    if (null != notice) {
      let obj4 = { variant: "body-xs/normal", color: "text-subtle", children: notice };
      tmp13Result2 = tmp13(tmp2(tmp3[7]).Text, obj4);
    }
    items[1] = tmp13Result2;
    return tmp16(tmp17, obj3);
  } else {
    let tmp9Result = null;
    if (null != url) {
      let tmp9 = closure_7;
      let coverColumn1;
      const tmp10 = accessibilityLabel;
      if (flag) {
        coverColumn1 = tmp.coverColumn;
      }
      let obj = { style: coverColumn1, children: tmp9(tmp5(tmp3[12]), obj5) };
      obj5 = { source: obj6, style: tmp7, resizeMode: "cover", accessible: false };
      obj6 = { uri: url };
      tmp9Result = tmp9(tmp10, obj);
    }
    return tmp9Result;
  }
}
let _asyncToGenerator = _asyncToGenerator_mod;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { coverColumn: obj2, cover: obj3, coverBusy: obj4, icon: size, tile: { overflow: "hidden", alignItems: "center", justifyContent: "center", height: "100%", width: "100%" }, image: { width: "100%", height: "100%" }, editCover: obj5, profile: obj6, text: obj7, name: obj8, description: obj9 };
obj2 = { alignSelf: "center", width: "100%", maxWidth: 400, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md };
obj4 = { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
size = { alignSelf: "flex-start", width: nativeDefault.space.PX_48, height: nativeDefault.space.PX_48, borderRadius: nativeDefault.radii.md };
obj5 = { position: "absolute", bottom: nativeDefault.space.PX_8, start: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM, borderRadius: nativeDefault.radii.round, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
obj6 = { gap: nativeDefault.space.PX_16 };
obj7 = { gap: nativeDefault.space.PX_8 };
obj8 = { color: nativeDefault.colors.TEXT_STRONG, alignSelf: "stretch", padding: 0 };
const merged = Object.assign(Text_Text.TextStyleSheet["heading-lg/semibold"]);
obj9 = { color: nativeDefault.colors.TEXT_SUBTLE, alignSelf: "stretch", padding: 0 };
const merged1 = Object.assign(Text_Text.TextStyleSheet["body-sm/normal"]);
let closure_10 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerProfile.tsx");

export default function ConjureAddToServerProfile(review) {
  let autoCoverLoading;
  let callback;
  let clearCover;
  let closure_1;
  let closure_3;
  let editable;
  let first;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items2;
  let saving;
  let stringResult;
  let tmp18;
  review = review.review;
  importDefault = review.onDescriptionSelectionChange;
  _asyncToGenerator = undefined;
  const onConjureIcon = review.onConjureIcon;
  const tmp = closure_10();
  let identity = review.identity;
  ({ editable, saving, autoCoverLoading } = review);
  [first, _asyncToGenerator] = react.useState(false);
  const items = [identity, review.projectId];
  let obj = { cover: true, url: identity.coverURL, editable, disabled: saving, loading: autoCoverLoading, onChange: identity.setCover, onScreenshot: callback, onRemove: clearCover, notice: stringResult };
  callback = react.useCallback(_asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let closure_2;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c3;
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            review = undefined;
            v0(true);
            c3 = 2;
            c4 = 3;
            c5 = 1;
            const obj4 = { value: tmp(identity[18])(review.projectId, { refresh: true, skipClientCapture: true }), done: false };
            return obj4;
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_129_3(false);
          throw identity;
        } else {
          if (2 === c4) {
            c3 = 1;
            const intl2 = review(identity[10]).intl;
            showImageError(intl2.string(tmp(identity[11])["/SoEe4"]));
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_3(false);
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            review = value;
            if (null != review) {
              closure_129_2.setScreenshotCover(review);
            } else {
              const intl = review(identity[10]).intl;
              showImageError(intl.string(tmp(identity[11]).KW9Lbz));
            }
            c3 = 1;
          }
          c3 = 0;
          closure_129_3(false);
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp40) {
        identity = tmp40;
        if (0 === c3) {
          c5 = 3;
          throw tmp40;
        } else if (1 === tmp42) {
          c4 = 1;
        } else {
          c4 = 2;
        }
      }
    }
  }), items);
  if (!autoCoverLoading) {
    autoCoverLoading = first;
  }
  clearCover = undefined;
  if (null != identity.coverURL) {
    clearCover = identity.clearCover;
  }
  stringResult = null;
  if (identity.coverFromScreenshot) {
    let intl = review(identity[10]).intl;
    stringResult = intl.string(require("module_4499").eQFG7M);
  }
  const items1 = [tmp7(tmp8, obj), ];
  let obj2 = { style: tmp.profile, children: items2 };
  let obj3 = { url: identity.iconURL, editable, disabled: saving, onChange: identity.setIcon, onConjure: onConjureIcon };
  items2 = [tmp7(tmp8, obj3), ];
  let obj4 = { style: tmp.text, children: tmp5(tmp6, tmp18) };
  const obj5 = { children: null };
  if (editable) {
    const obj6 = { style: tmp.name, accessibilityLabel: intl2.string(require("module_4499").knevPu), placeholder: intl3.string(require("module_4499")["BC/eIO"]), value: null, onChangeText: null, autoCorrect: false, spellCheck: false, maxLength: review(identity[20]).MAX_PROJECT_NAME_LENGTH, editable: !saving };
    const BottomSheetTextInput = tmp15(tmp16[19]).BottomSheetTextInput;
    intl2 = tmp15(tmp16[10]).intl;
    intl3 = tmp15(tmp16[10]).intl;
    ({ name: obj8.value, setName: obj8.onChangeText } = review);
    const items3 = [tmp7(BottomSheetTextInput, obj6), , ];
    let tmp7Result = null;
    if (null != review.nameError) {
      const obj7 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: review.nameError };
      tmp7Result = tmp7(tmp15(tmp16[7]).Text, obj7);
    }
    items3[1] = tmp7Result;
    const obj9 = {
      style: tmp.description,
      accessibilityLabel: intl4.string(require("module_4499").ynaGa1),
      placeholder: intl5.string(require("module_4499")["I+3UTL"]),
      value: null,
      onChangeText: null,
      onSelectionChange(nativeEvent) {
          let tmpResult;
          if (closure_1 != null) {
            tmpResult = tmp(nativeEvent.nativeEvent.selection.end);
          }
          return tmpResult;
        },
      maxLength: review(identity[20]).MAX_APP_DESCRIPTION_LENGTH,
      multiline: true,
      scrollEnabled: false,
      editable: !saving
    };
    const BottomSheetTextInput2 = tmp15(tmp16[19]).BottomSheetTextInput;
    intl4 = tmp15(tmp16[10]).intl;
    intl5 = tmp15(tmp16[10]).intl;
    ({ description: obj10.value, setDescription: obj10.onChangeText } = identity);
    items3[2] = closure_7(BottomSheetTextInput2, obj9);
    obj5.children = items3;
    tmp18 = obj5;
  } else {
    const obj11 = { variant: "heading-lg/semibold", color: "text-strong", children: review.name };
    const items4 = [tmp7(tmp15(identity[7]).Text, obj11), ];
    let tmp7Result2 = null;
    if ("" !== identity.description) {
      const obj21 = { variant: "body-sm/normal", color: "text-subtle", children: identity.description };
      tmp7Result2 = tmp7(tmp15(tmp16[7]).Text, obj21);
    }
    items4[1] = tmp7Result2;
    obj5.children = items4;
    tmp18 = obj5;
  }
  const obj22 = { children: items1 };
  items2[1] = closure_7(View, obj4);
  items1[1] = closure_8(View, obj2);
  return closure_8(closure_9, obj22);
};
