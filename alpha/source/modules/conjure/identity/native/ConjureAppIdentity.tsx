// Module ID: 11166
// Function ID: 11167
// Name: ConjureAppIdentity
// Dependencies: [32, 5, 19, 17, 21, 5398, 575, 6737, 6749, 11167, 1114, 4499, 1500, 11078, 10338, 11168, 6978, 6142, 10249, 11170, 7025, 11171, 6122, 6868, 5926, 7136, 5553, 7621, 2]
// Exports: ConjureAppIdentitySection

// Module 11166 (ConjureAppIdentity)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import Text_Text from "Text/Text" /* 5926 */;
import FastImageDefault from "FastImage" /* 6122 */;
import TrashIcon from "TrashIcon" /* 6142 */;
import ImagePickerDefault from "ImagePicker" /* 6749 */;
import ActivityIndicator_ActivityIndicator from "ActivityIndicator/ActivityIndicator" /* 6868 */;
import ImageIcon from "ImageIcon" /* 6978 */;
import Card_Card from "Card/Card" /* 7025 */;
import UploadIcon from "UploadIcon" /* 10338 */;
import MagicWandIcon from "MagicWandIcon" /* 11168 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c3, c4;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let rect;
let value = function _pickConjureAppImage() {
  let obj = _asyncToGenerator(async (arg0, value) => {
    let intl;
    let intl2;
    let obj8;
    function pickedImageType(arg0) {
      const items = [, , ];
      ({ mimeType: arr[0], fileType: arr[1], type: arr[2] } = arg0);
      const str = items.find((arr) => {
        let hasItem;
        if (arr != null) {
          hasItem = arr.includes("/");
        }
        return true === hasItem;
      });
      if (null != str) {
        let str3 = "image/jpeg";
        if ("image/jpg" !== str.toLowerCase()) {
          str3 = str.toLowerCase();
        }
        return str3;
      } else {
        const obj3 = { uri: null, overrideFilename: null };
        ({ uri: obj2.uri, fileName: obj2.overrideFilename } = arg0);
        const obj = imagepng(closure_1_2[7]);
        const type = obj.getFile(obj3).type;
        let tmp3 = null;
        if ("unknown" !== type) {
          tmp3 = type;
        }
        return tmp3;
      }
    }
    if (c4 === 2) {
      c4 = 3;
      const str4 = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let imagepng;
        let first;
        let closure_2;
        let image;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_1 = tmp2;
            imagepng = undefined;
            first = undefined;
            closure_2 = undefined;
            image = undefined;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: obj8.launchImageLibraryAsync({ mediaType: "photo", selectionLimit: 1, includeBase64: true }), done: false };
            obj8 = ImagePickerDefault;
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          imagepng = value;
          let tmp9 = null;
          if (!imagepng.didCancel) {
            const assets = imagepng.assets;
            first = undefined;
            if (assets != null) {
              first = assets[0];
            }
            tmp9 = first;
          }
          first = tmp9;
          let base64;
          if (first != null) {
            base64 = first.base64;
          }
          if (null == base64) {
            c4 = 3;
            return { value: null, done: true };
          } else {
            let obj10;
            closure_2 = pickedImageType(first);
            if (null != closure_2) {
              const CONJURE_VIEWABLE_IMAGE_TYPES = closure_130_0(closure_130_2[9]).CONJURE_VIEWABLE_IMAGE_TYPES;
              if (!CONJURE_VIEWABLE_IMAGE_TYPES.has(closure_2)) {
                value = { error: intl.string(closure_130_1(closure_130_2[11]).TWrjpi) };
                intl = closure_130_0(closure_130_2[10]).intl;
                c4 = 3;
                const obj7 = { value, done: true };
                return obj7;
              }
            }
            let c0 = closure_2;
            if (closure_2 == null) {
              let str = "image/png";
              c0 = "image/png";
            }
            const _HermesInternal = HermesInternal;
            const str2 = ";base64,";
            let str3 = "data:";
            image = "data:" + c0 + ";base64," + first.base64;
            let obj3 = closure_130_0(closure_130_2[12]);
            const dataUriFileSizeResult = obj3.dataUriFileSize(image);
            if (dataUriFileSizeResult > closure_130_0(closure_130_2[13]).MAX_CONJURE_APP_ICON_BYTES) {
              const obj9 = { error: intl2.string(closure_130_1(closure_130_2[11]).ZTAAMc) };
              intl2 = closure_130_0(closure_130_2[10]).intl;
              obj10 = obj9;
            } else {
              obj10 = { image };
            }
            c4 = 3;
            const obj11 = { value: obj10, done: true };
            return obj11;
          }
        }
      } catch (tmp39) {
        c4 = 3;
        throw tmp39;
      }
    }
  });
  return obj(...arguments);
};
function useConjureAppImagePicker(onChange) {
  let callback;
  onChange = onChange.onChange;
  const onError = onChange.onError;
  const onConjure = onChange.onConjure;
  const onScreenshot = onChange.onScreenshot;
  const onRemove = onChange.onRemove;
  let stringResult = arg1;
  if (arg1 === undefined) {
    const tmp3 = onConjure;
    let intl = onChange(onConjure[10]).intl;
    const tmp4 = onError;
    stringResult = intl.string(onError(onConjure[11]).vrKnie);
  }
  react = stringResult;
  let items = [onChange, onError];
  const pick = react.useCallback(onRemove(function*(arg0, value) {
    let closure_0;
    function pickConjureAppImage() {
      return closure_1_11(...arguments);
    }
    if (c4 === 2) {
      c4 = 3;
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
      let c2;
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            onChange = undefined;
            c2 = 1;
            c3 = 2;
            c4 = 1;
            const obj4 = { value: pickConjureAppImage(), done: false };
            return obj4;
          }
        } else if (1 === c3) {
          c2 = 0;
          c4 = 3;
          return { value: "JSON", done: null };
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          onChange = value;
          c2 = 0;
          if (null != onChange) {
            if ("error" in onChange) {
              closure_129_1(onChange.error);
            } else {
              closure_129_1(null);
              closure_129_0(onChange.image);
            }
          }
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp18) {
        if (0 === c2) {
          c4 = 3;
          throw tmp18;
        } else {
          c3 = 1;
        }
      }
    }
  }), items);
  const items1 = [onError, onRemove];
  const callback1 = react.useCallback(() => {
    onError(null);
    if (onRemove != null) {
      onRemove();
    }
  }, items1);
  const items2 = [stringResult, callback1, onConjure, onRemove, onScreenshot, pick];
  let obj = {
    pick,
    menuItems: react.useMemo(() => {
      let intl;
      let intl2;
      let intl3;
      if (null == onConjure) {
        if (null == onScreenshot) {
          if (null == onRemove) {
            return [];
          }
        }
      }
      const obj = { label: intl.string(intl7.t["MsUY/S"]), IconComponent: UploadIcon.UploadIcon, action };
      intl = intl7.intl;
      const items = [obj];
      if (null != onConjure) {
        const push = items.push;
        const obj2 = { label: react, IconComponent: MagicWandIcon.MagicWandIcon, action: onConjure };
        push(obj2);
      }
      if (null != onScreenshot) {
        const push2 = items.push;
        const obj3 = { label: intl2.string(_modDef4499.oNaz83), IconComponent: ImageIcon.ImageIcon, action: tmp8 };
        intl2 = tmp4(1114).intl;
        push2(obj3);
      }
      if (null != onRemove) {
        const push3 = items.push;
        const obj4 = { label: intl3.string(_modDef4499.GY3j4h), IconComponent: TrashIcon.TrashIcon, variant: "destructive", action: callback1 };
        intl3 = tmp4(1114).intl;
        push3(obj4);
      }
      return items;
    }, items2)
  };
  return obj;
}
class ConjureAppIconTile {
  constructor(iconURL) {
    let items2;
    let onChange;
    let onConjure;
    let tmp10;
    let tmp11;
    iconURL = iconURL.iconURL;
    size = iconURL.size;
    let num = iconURL.radius;
    if (num === undefined) {
      num = 16;
    }
    const disabled = iconURL.disabled;
    const onRemove = iconURL.onRemove;
    const onError = iconURL.onError;
    ({ onChange, onConjure } = iconURL);
    const tmp = closure_10();
    let tmp2 = null == iconURL;
    let closure_6 = tmp2;
    const tmp3 = useConjureAppImagePicker({ onChange, onError, onConjure });
    const pick = tmp3.pick;
    const menuItems = tmp3.menuItems;
    let items = [onError, onRemove];
    const action = onError.useCallback(() => {
      onError(null);
      if (onRemove != null) {
        onRemove();
      }
    }, items);
    let items1 = [menuItems, tmp2, action, onRemove, pick];
    const memo = onError.useMemo(() => {
      let intl;
      let intl2;
      const tmp2 = closure_6;
      if (!tmp2) {
        let items1;
        if (null != onRemove) {
          let tmp15 = menuItems;
          if (menuItems.length <= 0) {
            const obj2 = { label: intl2.string(_modDef4499.iwCCor), IconComponent: UploadIcon.UploadIcon, action: pick };
            intl2 = intl7.intl;
            const items = [obj2];
            tmp15 = items;
          }
          items1 = [];
          const obj = { label: intl.string(_modDef4499.gqtFOS), IconComponent: TrashIcon.TrashIcon, variant: "destructive", action };
          const arraySpreadResult = HermesBuiltin.arraySpread(items1, tmp15, 0);
          intl = intl7.intl;
          items1[arraySpreadResult] = obj;
        }
        return items1;
      }
      items1 = menuItems;
    }, items1);
    let obj = { style: tmp.tileFrame, children: items2 };
    const tmp5 = menuItems;
    const tmp6 = closure_6;
    if (0 === memo.length) {
      let obj2 = { iconURL, size, radius: num, disabled, onPress: pick };
      tmp11 = pick(IconTileCard, obj2);
      tmp10 = pick;
    } else {
      tmp10 = pick;
      const obj3 = {
        items: memo,
        triggerOnTap: true,
        enabled: !disabled,
        align: "below",
        children(ref) {
            let obj2;
            const obj = { ref: ref.ref, accessibilityActions: ref.accessibilityActions, onAccessibilityAction: ref.onAccessibilityAction, children: metroImportDefault(IconTileCard, obj2) };
            obj2 = { iconURL, size, radius: num, disabled, onPress: ref.onPress };
            return metroImportDefault(View, obj);
          }
      };
      tmp11 = pick(iconURL(num[18]).ContextMenu, obj3);
    }
    items2 = [tmp11, ];
    let tmp10Result = null;
    if (!tmp2) {
      tmp10Result = null;
      if (!disabled) {
        let tmp15 = size;
        const obj4 = { style: tmp.editIcon };
        tmp10Result = tmp10(size(num[19]), obj4);
      }
    }
    items2[1] = tmp10Result;
    return tmp5(tmp6, obj);
  }
}
function IconTileCard(arg0) {
  let disabled;
  let iconURL;
  let items;
  let obj4;
  let onPress;
  let radius;
  let string;
  let t;
  let tmp3Result;
  ({ iconURL, size } = arg0);
  ({ radius, disabled, onPress } = arg0);
  const tmp = closure_10();
  let str = "subtle";
  const Card = Card_Card.Card;
  if (null == iconURL) {
    str = "strong";
  }
  const obj = { variant: "secondary", border: str, radius, style: items, accessibilityLabel: string(null == iconURL ? t["MsUY/S"] : t.VATxfe), disabled, onPress, children: tmp3Result };
  items = [tmp.tile, { width: size, height: size }, null == iconURL && tmp.tileEmpty];
  const intl = tmp4(1114).intl;
  string = intl.string;
  t = tmp4(1114).t;
  if (null == iconURL) {
    const obj2 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
    const ImagePlusIcon = tmp4(11171).ImagePlusIcon;
    tmp3Result = tmp3(ImagePlusIcon, obj2);
  } else {
    const obj3 = { source: obj4, style: tmp.tileImage, resizeMode: "cover" };
    obj4 = { uri: iconURL };
    tmp3Result = tmp3(FastImageDefault, obj3);
  }
  return metroImportDefault(Card, obj);
}
class ConjureAppCoverTile {
  constructor(coverURL) {
    let _undefined;
    let c6;
    let coverTile;
    let emptyCardResult;
    let items1;
    let onChange;
    let onConjure;
    let onRemove;
    let tmp17;
    let tmp24;
    let tmp5;
    let tmp8;
    let tmp9;
    coverURL = coverURL.coverURL;
    const disabled = coverURL.disabled;
    let flag = coverURL.loading;
    if (flag === undefined) {
      flag = false;
    }
    let onScreenshotCover = coverURL.onScreenshotCover;
    const onCaptureCover = coverURL.onCaptureCover;
    const onError = coverURL.onError;
    c6 = undefined;
    let menuItems;
    let emptyCard;
    ({ onChange, onConjure, onRemove } = coverURL);
    const tmp = closure_10();
    react = tmp;
    const tmp2 = null == coverURL;
    let tmp3 = react;
    const tmp4 = onCaptureCover(react.useState(false), 2);
    [tmp5, c6] = tmp4;
    flag = tmp5;
    let items = [onCaptureCover, onError, onScreenshotCover];
    let obj = { onChange, onError, onConjure, onScreenshot: tmp8, onRemove: tmp9 };
    tmp8 = undefined;
    let tmp7 = useConjureAppImagePicker;
    if (null != onCaptureCover) {
      if (null != onScreenshotCover) {
        tmp8 = tmp6;
      }
    }
    tmp9 = undefined;
    if (!tmp2) {
      tmp9 = onRemove;
    }
    menuItems = tmp7(obj).menuItems;
    tmp7(obj);
    if (tmp2) {
      emptyCard = function emptyCard(onPress, accessibilityActions, onAccessibilityAction) {
        let intl;
        let intl3;
        let items;
        let items1;
        let stringResult;
        let tmp8;
        let tmpResult;
        const obj = { variant: "secondary", border: "strong", padding: "none", radius: 16, style: items, accessibilityLabel: intl.string(_modDef4499.HX14dX), accessibilityActions, onAccessibilityAction, accessibilityHint: stringResult, disabled: tmp8, onPress, children: tmpResult };
        items = [, ];
        ({ coverTile: arr[0], tileEmpty: arr[1] } = coverTile);
        const Card = Card_Card.Card;
        intl = intl7.intl;
        stringResult = undefined;
        if (menuItems.length > 0) {
          if (!disabled) {
            if (!flag) {
              const intl2 = tmp2(1114).intl;
              stringResult = intl2.string(tmp2(1114).t.X2x0MF);
            }
          }
        }
        tmp8 = disabled || flag;
        const tmp9 = flag;
        if (tmp9) {
          tmpResult = tmp(tmp2(6868).ActivityIndicator, {});
        } else {
          const obj2 = { children: items1 };
          const obj3 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
          const ImagePlusIcon = tmp2(11171).ImagePlusIcon;
          items1 = [metroImportDefault(ImagePlusIcon, obj3), ];
          const obj4 = { variant: "body-sm/medium", color: "text-subtle", children: intl3.string(_modDef4499.HX14dX) };
          const Text = tmp2(5926).Text;
          intl3 = tmp2(1114).intl;
          items1[1] = metroImportDefault(Text, obj4);
          tmpResult = metroImportAll(React4, obj2);
        }
        return metroImportDefault(Card, obj);
      };
      let obj2 = { style: tmp.coverFrame, children: emptyCardResult };
      const tmp21 = c6;
      if (0 === menuItems.length) {
        emptyCardResult = emptyCard(tmp11);
      } else {
        let obj3 = {
          items: menuItems,
          triggerOnTap: true,
          enabled: tmp24,
          keyboardShouldPersistTaps: "handled",
          children(ref) {
                const obj = { ref: ref.ref, children: emptyCard(ref.onPress, ref.accessibilityActions, ref.onAccessibilityAction) };
                return metroImportDefault(View, obj);
              }
        };
        tmp24 = !disabled;
        const ContextMenu2 = coverURL(onScreenshotCover[18]).ContextMenu;
        if (!disabled) {
          tmp24 = !tmp5;
        }
        emptyCardResult = tmp20(ContextMenu2, obj3);
      }
      return flag(tmp21, obj2);
    } else {
      let obj4 = { style: tmp.coverFrame, children: items1 };
      let obj5 = {
        items: menuItems,
        triggerOnTap: true,
        enabled: tmp17,
        keyboardShouldPersistTaps: "handled",
        children(ref) {
            let Card;
            let accessibilityActions;
            let intl;
            let items;
            let obj2;
            let obj4;
            let onAccessibilityAction;
            let onPress;
            let stringResult;
            let tmp3;
            let tmp8;
            ({ onPress, accessibilityActions, onAccessibilityAction } = ref);
            const obj = { ref: ref.ref, children: tmp3(Card, obj2) };
            obj2 = { variant: "secondary", border: "subtle", padding: "none", radius: 16, style: coverTile.coverTile, accessibilityLabel: intl.string(_modDef4499.hWGi2y), accessibilityActions, onAccessibilityAction, accessibilityHint: stringResult, disabled: tmp8, onPress, children: items };
            Card = Card_Card.Card;
            intl = intl7.intl;
            tmp8 = disabled;
            stringResult = undefined;
            tmp3 = metroImportAll;
            if (!disabled) {
              if (!flag) {
                const intl2 = tmp4(1114).intl;
                stringResult = intl2.string(tmp4(1114).t.X2x0MF);
              }
            }
            if (!tmp8) {
              tmp8 = flag;
            }
            const obj3 = { source: obj4, style: coverTile.tileImage, resizeMode: "cover", accessible: false };
            obj4 = { uri: coverURL };
            items = [metroImportDefault(FastImageDefault, obj3), ];
            let tmpResult = null;
            if (flag) {
              const obj5 = { style: coverTile.coverBusy, children: metroImportDefault(ActivityIndicator_ActivityIndicator.ActivityIndicator, {}) };
              tmpResult = tmp(tmp2, obj5);
            }
            items[1] = tmpResult;
            return metroImportDefault(View, obj);
          }
      };
      tmp17 = !disabled;
      const ContextMenu = coverURL(onScreenshotCover[18]).ContextMenu;
      const tmp12 = menuItems;
      const tmp13 = c6;
      const tmp16 = onScreenshotCover;
      if (!disabled) {
        tmp17 = !tmp5;
      }
      items1 = [tmp14(ContextMenu, obj5), ];
      let tmp14Result = null;
      if (!disabled) {
        tmp14Result = null;
        if (!tmp5) {
          const obj6 = { style: tmp.editIcon };
          tmp14Result = tmp14(disabled(tmp16[19]), obj6);
        }
      }
      items1[1] = tmp14Result;
      return tmp12(tmp13, obj4);
    }
  }
}
let react = react_mod;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
value = { tileFrame: { alignSelf: "flex-start" }, tile: { padding: 0, alignItems: "center", justifyContent: "center", overflow: "hidden" }, tileEmpty: { borderStyle: "dashed" }, tileImage: { width: "100%", height: "100%" }, editIcon: rect, mediaSection: obj2, mediaStage: { width: "100%", maxWidth: 400 }, coverFrame: { width: "100%" }, coverTile: obj3, coverBusy: obj4, iconRow: obj5, iconCutout: obj6, coverHint: obj7 };
rect = { position: "absolute", top: -nativeDefault.space.PX_4, right: -nativeDefault.space.PX_4, pointerEvents: "none" };
createStyles = createStyles.createStyles;
obj2 = { gap: nativeDefault.space.PX_8 };
obj3 = { width: "100%", aspectRatio: 1.7777777777777777, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, overflow: "hidden" };
obj4 = { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
obj5 = { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12 };
obj6 = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj7 = { paddingBottom: nativeDefault.space.PX_6 };
const authStore = createStyles(value);
let size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/identity/native/ConjureAppIdentity.tsx");

export { useConjureAppImagePicker };
export { ConjureAppIconTile };
export { ConjureAppCoverTile };
export function ConjureAppIdentitySection(coverFromScreenshot) {
  let coverURL;
  let description;
  let disabled;
  let iconURL;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items;
  let items1;
  let items2;
  let name;
  let nameError;
  let obj9;
  let onCaptureCover;
  let onCoverChange;
  let onCoverRemove;
  let onDescriptionChange;
  let onIconChange;
  let onIconRemove;
  let onNameChange;
  let onScreenshotCover;
  let tmp3;
  let tmp4;
  let flag = coverFromScreenshot.coverFromScreenshot;
  ({ iconURL, onIconChange, onIconRemove, coverURL } = coverFromScreenshot);
  if (flag === undefined) {
    flag = false;
  }
  ({ nameError, disabled, onCoverChange, onScreenshotCover, onCaptureCover, onCoverRemove, name, onNameChange, description, onDescriptionChange } = coverFromScreenshot);
  if (disabled === undefined) {
    disabled = false;
  }
  const tmp = closure_10();
  [tmp3, tmp4] = react.useState(null);
  const obj = { style: tmp.mediaSection, children: items };
  const obj2 = { variant: "body-sm/semibold", color: "text-subtle", children: intl.string(_modDef4499["6ZNmn9"]) };
  _slicedToArray(react.useState(null), 2);
  const Text = Text_Text.Text;
  intl = intl7.intl;
  items = [metroImportDefault(Text, obj2), , , ];
  const obj3 = { style: tmp.mediaStage, children: items1 };
  items1 = [metroImportDefault(ConjureAppCoverTile, { coverURL, disabled, onChange: onCoverChange, onScreenshotCover, onCaptureCover, onRemove: onCoverRemove, onError: tmp4 }), ];
  const obj4 = { style: tmp.iconRow, children: items2 };
  items2 = [, ];
  const obj5 = { style: tmp.iconCutout, children: metroImportDefault(ConjureAppIconTile, { iconURL, size: 56, radius: 12, disabled, onChange: onIconChange, onRemove: onIconRemove, onError: tmp4 }) };
  items2[0] = metroImportDefault(View, obj5);
  const obj6 = { style: tmp.coverHint, variant: "body-xs/medium", color: "text-muted", children: intl2.string(_modDef4499.mG9jDA) };
  const Text2 = Text_Text.Text;
  intl2 = intl7.intl;
  items2[1] = metroImportDefault(Text2, obj6);
  items1[1] = metroImportAll(View, obj4);
  items[1] = metroImportAll(View, obj3);
  let tmp8Result = null;
  const tmp6 = React4;
  if (flag) {
    const obj7 = { variant: "body-xs/normal", color: "text-subtle", children: intl3.string(_modDef4499.eQFG7M) };
    const Text3 = tmp9(5926).Text;
    intl3 = tmp9(1114).intl;
    tmp8Result = tmp8(Text3, obj7);
  }
  items[2] = tmp8Result;
  let tmp8Result2 = null;
  if (null != tmp3) {
    const obj8 = { accessibilityLiveRegion: "polite", children: metroImportDefault(Text_Text.Text, obj9) };
    obj9 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp3 };
    tmp8Result2 = tmp8(tmp7, obj8);
  }
  items[3] = tmp8Result2;
  const items3 = [metroImportAll(View, obj), , ];
  const obj10 = { label: intl4.string(_modDef4499.GWBCF9), value: name, onChange: onNameChange, maxLength: ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH, disabled, errorMessage: nameError };
  const TextInput = tmp9(7136).TextInput;
  intl4 = tmp9(1114).intl;
  const obj11 = { children: items3 };
  items3[1] = metroImportDefault(TextInput, obj10);
  const obj12 = { label: intl5.string(_modDef4499.ynaGa1), placeholder: intl6.string(_modDef4499["I+3UTL"]), value: description, onChange: onDescriptionChange, maxLength: ConjureProjectTypes.MAX_APP_DESCRIPTION_LENGTH, disabled };
  const TextArea = tmp9(7621).TextArea;
  intl5 = tmp9(1114).intl;
  intl6 = tmp9(1114).intl;
  items3[2] = metroImportDefault(TextArea, obj12);
  return metroImportAll(tmp6, obj11);
}
