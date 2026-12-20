// Module ID: 10982
// Function ID: 10983
// Name: ConjureAppIdentity
// Dependencies: [32, 5, 19, 17, 21, 5299, 575, 6638, 6650, 10983, 1114, 4434, 1499, 10949, 10220, 10984, 6043, 10131, 10986, 6926, 10987, 6023, 5827, 7037, 5454, 7522, 2]
// Exports: ConjureAppIdentitySection, useConjureAppImagePicker

// Module 10982 (ConjureAppIdentity)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5454 */;
import Text_Text from "Text/Text" /* 5827 */;
import FastImageDefault from "FastImage" /* 6023 */;
import TrashIcon from "TrashIcon" /* 6043 */;
import ImagePickerDefault from "ImagePicker" /* 6650 */;
import Card_Card from "Card/Card" /* 6926 */;
import UploadIcon from "UploadIcon" /* 10220 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let c4;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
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
class ConjureAppIconTile {
  constructor(iconURL) {
    let callback;
    let items4;
    let onChange;
    let onRemove;
    let tmp12;
    let tmp13;
    iconURL = iconURL.iconURL;
    size = iconURL.size;
    let num = iconURL.radius;
    if (num === undefined) {
      num = 16;
    }
    const disabled = iconURL.disabled;
    ({ onChange, onRemove } = iconURL);
    const onError = iconURL.onError;
    const onConjure = iconURL.onConjure;
    const tmp = closure_10();
    let tmp2 = null == iconURL;
    let closure_6 = tmp2;
    let intl = iconURL(num[10]).intl;
    const stringResult = intl.string(size(num[11]).vrKnie);
    let c3 = stringResult;
    let items = [onChange, onError];
    const onPress = onError.useCallback(onRemove(async (arg0, value) => {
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
              onChange2 = undefined;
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
            onChange2 = value;
            c2 = 0;
            if (null != onChange2) {
              if ("error" in onChange2) {
                closure_129_1(onChange2.error);
              } else {
                closure_129_1(null);
                closure_129_0(onChange2.image);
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
    let items1 = [stringResult, onConjure, onPress];
    const memo = onError.useMemo(() => {
      let intl;
      let items;
      if (null == onConjure) {
        items = [];
      } else {
        const obj = { label: intl.string(coverURL(onRemove[10]).t["MsUY/S"]), IconComponent: coverURL(onRemove[14]).UploadIcon, action };
        intl = coverURL(onRemove[10]).intl;
        items = [obj, ];
        items[1] = { label, IconComponent: coverURL(onRemove[15]).MagicWandIcon, action: tmp };
        const obj2 = { label, IconComponent: coverURL(onRemove[15]).MagicWandIcon, action: tmp };
      }
      return items;
    }, items1);
    const items2 = [onError, onRemove];
    const callback1 = onError.useCallback(() => {
      onError(null);
      if (onRemove != null) {
        onRemove();
      }
    }, items2);
    const items3 = [memo, tmp2, callback1, onRemove, onPress];
    const memo1 = onError.useMemo(() => {
      let intl;
      let intl2;
      const tmp2 = closure_6;
      if (!tmp2) {
        let items1;
        if (null != onRemove) {
          let tmp15 = memo;
          if (memo.length <= 0) {
            const obj2 = { label: intl2.string(_modDef4434.iwCCor), IconComponent: UploadIcon.UploadIcon, action };
            intl2 = intl6.intl;
            const items = [obj2];
            tmp15 = items;
          }
          items1 = [];
          const obj = { label: intl.string(_modDef4434.gqtFOS), IconComponent: TrashIcon.TrashIcon, variant: "destructive", action: callback1 };
          const arraySpreadResult = HermesBuiltin.arraySpread(items1, tmp15, 0);
          intl = intl6.intl;
          items1[arraySpreadResult] = obj;
        }
        return items1;
      }
      items1 = memo;
    }, items3);
    let obj = { style: tmp.tileFrame, children: items4 };
    const tmp10 = memo;
    const tmp11 = closure_6;
    const tmp3 = iconURL;
    const tmp5 = size;
    if (0 === memo1.length) {
      let tmp15 = IconTileCard;
      let obj2 = { iconURL, size, radius: num, disabled, onPress };
      tmp13 = onPress(IconTileCard, obj2);
      tmp12 = onPress;
    } else {
      tmp12 = onPress;
      const obj3 = {
        items: memo1,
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
      tmp13 = onPress(tmp3(tmp4[17]).ContextMenu, obj3);
    }
    items4 = [tmp13, ];
    let tmp12Result = null;
    if (!tmp2) {
      tmp12Result = null;
      if (!disabled) {
        const obj4 = { style: tmp.editIcon };
        tmp12Result = tmp12(tmp5(tmp4[18]), obj4);
      }
    }
    items4[1] = tmp12Result;
    return tmp10(tmp11, obj);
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
    const ImagePlusIcon = tmp4(10987).ImagePlusIcon;
    tmp3Result = tmp3(ImagePlusIcon, obj2);
  } else {
    const obj3 = { source: obj4, style: tmp.tileImage, resizeMode: "cover" };
    obj4 = { uri: iconURL };
    tmp3Result = tmp3(FastImageDefault, obj3);
  }
  return metroImportDefault(Card, obj);
}
function ConjureAppCoverTile(coverURL) {
  let Card;
  let callback;
  let coverTile;
  let intl2;
  let intl3;
  let items4;
  let items5;
  let items6;
  let obj3;
  let tmp15Result;
  coverURL = coverURL.coverURL;
  const disabled = coverURL.disabled;
  const onRemove = coverURL.onRemove;
  const onError = coverURL.onError;
  const onChange = coverURL.onChange;
  const tmp = closure_10();
  _asyncToGenerator = tmp;
  let obj = { onChange, onError };
  let onChange2 = obj.onChange;
  const onError2 = obj.onError;
  const onConjure = obj.onConjure;
  let tmp2 = coverURL;
  const tmp3 = onRemove;
  let intl = coverURL(onRemove[10]).intl;
  const tmp4 = disabled;
  let stringResult = intl.string(disabled(onRemove[11]).vrKnie);
  let c3 = stringResult;
  let onPress;
  let items = [onChange2, onError2];
  onPress = onPress.useCallback(_asyncToGenerator(async (arg0, value) => {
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
            onChange2 = undefined;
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
          onChange2 = value;
          c2 = 0;
          if (null != onChange2) {
            if ("error" in onChange2) {
              closure_129_1(onChange2.error);
            } else {
              closure_129_1(null);
              closure_129_0(onChange2.image);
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
  const items1 = [stringResult, onConjure, onPress];
  const memo = onPress.useMemo(() => {
    let intl;
    let items;
    if (null == onConjure) {
      items = [];
    } else {
      const obj = { label: intl.string(coverURL(onRemove[10]).t["MsUY/S"]), IconComponent: coverURL(onRemove[14]).UploadIcon, action };
      intl = coverURL(onRemove[10]).intl;
      items = [obj, ];
      items[1] = { label, IconComponent: coverURL(onRemove[15]).MagicWandIcon, action: tmp };
      const obj2 = { label, IconComponent: coverURL(onRemove[15]).MagicWandIcon, action: tmp };
    }
    return items;
  }, items1);
  const items2 = [onError, onRemove];
  const callback1 = onPress.useCallback(() => {
    onError(null);
    onRemove();
  }, items2);
  const items3 = [callback1, onPress];
  if (null == coverURL) {
    let obj2 = { style: tmp.coverFrame, children: closure_8(Card, obj3) };
    obj3 = { variant: "secondary", border: "strong", padding: "none", radius: 16, style: items4, accessibilityLabel: intl2.string(tmp4(tmp3[11]).HX14dX), disabled, onPress, children: items5 };
    items4 = [, ];
    ({ coverTile: arr5[0], tileEmpty: arr5[1] } = tmp);
    Card = tmp2(tmp3[19]).Card;
    intl2 = tmp2(tmp3[10]).intl;
    let obj4 = { size: "md", color: tmp4(tmp3[6]).colors.ICON_MUTED };
    const ImagePlusIcon = tmp2(tmp3[20]).ImagePlusIcon;
    items5 = [closure_7(ImagePlusIcon, obj4), ];
    const obj5 = { variant: "body-sm/medium", color: "text-subtle", children: intl3.string(tmp4(tmp3[11]).HX14dX) };
    const Text = tmp2(tmp3[22]).Text;
    intl3 = tmp2(tmp3[10]).intl;
    items5[1] = closure_7(Text, obj5);
    tmp15Result = closure_7(callback1, obj2);
  } else {
    const obj6 = { style: tmp.coverFrame, children: items6 };
    const obj7 = {
      items: tmp9,
      triggerOnTap: true,
      enabled: !disabled,
      keyboardShouldPersistTaps: "handled",
      children(ref) {
          let Card;
          let accessibilityActions;
          let intl;
          let obj2;
          let obj3;
          let obj4;
          let onAccessibilityAction;
          let onPress;
          let stringResult;
          ({ onPress, accessibilityActions, onAccessibilityAction } = ref);
          const obj = { ref: ref.ref, children: metroImportDefault(Card, obj2) };
          obj2 = { variant: "secondary", border: "subtle", padding: "none", radius: 16, style: coverTile.coverTile, accessibilityLabel: intl.string(_modDef4434.hWGi2y), accessibilityActions, onAccessibilityAction, accessibilityHint: stringResult, disabled, onPress, children: metroImportDefault(FastImageDefault, obj3) };
          Card = Card_Card.Card;
          intl = intl6.intl;
          stringResult = undefined;
          const tmp2 = View;
          const tmp5 = coverTile;
          if (!disabled) {
            const intl2 = tmp3(1114).intl;
            stringResult = intl2.string(tmp3(1114).t.X2x0MF);
          }
          obj3 = { source: obj4, style: tmp5.tileImage, resizeMode: "cover", accessible: false };
          obj4 = { uri: coverURL };
          return metroImportDefault(tmp2, obj);
        }
    };
    items6 = [closure_7(tmp2(tmp3[17]).ContextMenu, obj7), ];
    let tmp17Result = null;
    const tmp15 = closure_8;
    const tmp16 = callback1;
    const tmp17 = closure_7;
    if (!disabled) {
      const obj8 = { style: tmp.editIcon };
      tmp17Result = tmp17(tmp4(tmp3[18]), obj8);
    }
    items6[1] = tmp17Result;
    tmp15Result = tmp15(tmp16, obj6);
  }
  return tmp15Result;
}
let _slicedToArray = _slicedToArray_mod;
let _asyncToGenerator = _asyncToGenerator_mod;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
value = { tileFrame: { alignSelf: "flex-start" }, tile: { padding: 0, alignItems: "center", justifyContent: "center", overflow: "hidden" }, tileEmpty: { borderStyle: "dashed" }, tileImage: { width: "100%", height: "100%" }, editIcon: rect, mediaSection: obj2, mediaStage: { width: "100%", maxWidth: 400 }, coverFrame: { width: "100%" }, coverTile: obj3, iconRow: obj4, iconCutout: obj5, coverHint: obj6 };
rect = { position: "absolute", top: -nativeDefault.space.PX_4, right: -nativeDefault.space.PX_4, pointerEvents: "none" };
createStyles = createStyles.createStyles;
obj2 = { gap: nativeDefault.space.PX_8 };
obj3 = { width: "100%", aspectRatio: 1.7777777777777777, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, overflow: "hidden" };
obj4 = { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12 };
obj5 = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj6 = { paddingBottom: nativeDefault.space.PX_6 };
const authStore = createStyles(value);
let size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/identity/native/ConjureAppIdentity.tsx");

export function useConjureAppImagePicker(onChange) {
  onChange = onChange.onChange;
  const onError = onChange.onError;
  const onConjure = onChange.onConjure;
  let stringResult = arg1;
  if (arg1 === undefined) {
    const intl = onChange(onConjure[10]).intl;
    stringResult = intl.string(onError(onConjure[11]).vrKnie);
  }
  _slicedToArray = stringResult;
  let pick;
  const items = [onChange, onError];
  pick = react.useCallback(pick(async (arg0, value) => {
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
            onChange2 = undefined;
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
          onChange2 = value;
          c2 = 0;
          if (null != onChange2) {
            if ("error" in onChange2) {
              closure_129_1(onChange2.error);
            } else {
              closure_129_1(null);
              closure_129_0(onChange2.image);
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
  const items1 = [stringResult, onConjure, pick];
  const obj = {
    pick,
    menuItems: react.useMemo(() => {
      let intl;
      let items;
      if (null == onConjure) {
        items = [];
      } else {
        const obj = { label: intl.string(coverURL(onRemove[10]).t["MsUY/S"]), IconComponent: coverURL(onRemove[14]).UploadIcon, action };
        intl = coverURL(onRemove[10]).intl;
        items = [obj, ];
        items[1] = { label, IconComponent: coverURL(onRemove[15]).MagicWandIcon, action: tmp };
        const obj2 = { label, IconComponent: coverURL(onRemove[15]).MagicWandIcon, action: tmp };
      }
      return items;
    }, items1)
  };
  return obj;
}
export { ConjureAppIconTile };
export function ConjureAppIdentitySection(arg0) {
  let coverURL;
  let description;
  let disabled;
  let iconURL;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items;
  let items1;
  let items2;
  let name;
  let nameError;
  let obj8;
  let onCoverChange;
  let onCoverRemove;
  let onDescriptionChange;
  let onIconChange;
  let onIconRemove;
  let onNameChange;
  let tmp3;
  let tmp4;
  ({ nameError, disabled } = arg0);
  ({ iconURL, onIconChange, onIconRemove, coverURL, onCoverChange, onCoverRemove, name, onNameChange, description, onDescriptionChange } = arg0);
  if (disabled === undefined) {
    disabled = false;
  }
  const tmp = closure_10();
  [tmp3, tmp4] = react.useState(null);
  const obj = { style: tmp.mediaSection, children: items };
  const obj2 = { variant: "body-sm/semibold", color: "text-subtle", children: intl.string(_modDef4434["6ZNmn9"]) };
  _slicedToArray(react.useState(null), 2);
  const Text = Text_Text.Text;
  intl = intl6.intl;
  items = [metroImportDefault(Text, obj2), , ];
  const obj3 = { style: tmp.mediaStage, children: items1 };
  items1 = [metroImportDefault(ConjureAppCoverTile, { coverURL, disabled, onChange: onCoverChange, onRemove: onCoverRemove, onError: tmp4 }), ];
  const obj4 = { style: tmp.iconRow, children: items2 };
  items2 = [, ];
  const obj5 = { style: tmp.iconCutout, children: metroImportDefault(ConjureAppIconTile, { iconURL, size: 56, radius: 12, disabled, onChange: onIconChange, onRemove: onIconRemove, onError: tmp4 }) };
  items2[0] = metroImportDefault(View, obj5);
  const obj6 = { style: tmp.coverHint, variant: "body-xs/medium", color: "text-muted", children: intl2.string(_modDef4434.mG9jDA) };
  const Text2 = Text_Text.Text;
  intl2 = intl6.intl;
  items2[1] = metroImportDefault(Text2, obj6);
  items1[1] = metroImportAll(View, obj4);
  items[1] = metroImportAll(View, obj3);
  let tmp8Result = null;
  const tmp6 = React4;
  if (null != tmp3) {
    const obj7 = { accessibilityLiveRegion: "polite", children: metroImportDefault(Text_Text.Text, obj8) };
    obj8 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp3 };
    tmp8Result = tmp8(tmp7, obj7);
  }
  items[2] = tmp8Result;
  const items3 = [metroImportAll(View, obj), , ];
  const obj9 = { label: intl3.string(_modDef4434.GWBCF9), value: name, onChange: onNameChange, maxLength: ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH, disabled, errorMessage: nameError };
  const TextInput = tmp9(7037).TextInput;
  intl3 = tmp9(1114).intl;
  const obj10 = { children: items3 };
  items3[1] = metroImportDefault(TextInput, obj9);
  const obj11 = { label: intl4.string(_modDef4434.ynaGa1), placeholder: intl5.string(_modDef4434["I+3UTL"]), value: description, onChange: onDescriptionChange, maxLength: ConjureProjectTypes.MAX_APP_DESCRIPTION_LENGTH, disabled };
  const TextArea = tmp9(7522).TextArea;
  intl4 = tmp9(1114).intl;
  intl5 = tmp9(1114).intl;
  items3[2] = metroImportDefault(TextArea, obj11);
  return metroImportAll(tmp6, obj10);
}
