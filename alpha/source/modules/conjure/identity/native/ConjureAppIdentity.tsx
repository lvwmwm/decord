// Module ID: 10982
// Function ID: 10983
// Name: ConjureAppIdentity
// Dependencies: [32, 5, 19, 17, 21, 575, 5299, 6638, 6650, 10983, 1114, 4434, 1499, 10949, 10220, 10984, 10131, 10986, 6926, 10987, 6023, 5826, 7037, 5454, 5827, 7522, 2]
// Exports: ConjureAppIdentitySection, useConjureAppImagePicker

// Module 10982 (ConjureAppIdentity)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4434 from "module_4434" /* 4434 */;
import FastImageDefault from "FastImage" /* 6023 */;
import ImagePickerDefault from "ImagePicker" /* 6650 */;
import Card_Card from "Card/Card" /* 6926 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let c4, importDefault;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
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
        return { value: "JSON", done: "+95" };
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
    let items2;
    let onChange;
    let onConjure;
    let onError;
    let tmp10;
    let tmp9;
    iconURL = iconURL.iconURL;
    size = iconURL.size;
    let num = iconURL.radius;
    if (num === undefined) {
      num = 16;
    }
    const disabled = iconURL.disabled;
    ({ onChange, onError, onConjure } = iconURL);
    const tmp = closure_11();
    const tmp3 = num;
    let intl = iconURL(num[10]).intl;
    const tmp4 = size;
    const stringResult = intl.string(size(num[11]).vrKnie);
    let c3 = stringResult;
    let items = [onChange, onError];
    const callback = react.useCallback(_asyncToGenerator(async (arg0, value) => {
      let closure_0;
      function pickConjureAppImage() {
        return closure_1_12(...arguments);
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
          return { value: "JSON", done: "+95" };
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
            return { value: "JSON", done: "+95" };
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
            return { value: "JSON", done: "+95" };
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
    const items1 = [stringResult, onConjure, callback];
    const memo = react.useMemo(() => {
      let intl;
      let items;
      if (null == onConjure) {
        items = [];
      } else {
        const obj = { label: intl.string(iconURL(num[10]).t["MsUY/S"]), IconComponent: iconURL(num[14]).UploadIcon, action };
        intl = iconURL(num[10]).intl;
        items = [obj, ];
        items[1] = { label, IconComponent: iconURL(num[15]).MagicWandIcon, action: tmp };
        const obj2 = { label, IconComponent: iconURL(num[15]).MagicWandIcon, action: tmp };
      }
      return items;
    }, items1);
    let obj = { style: tmp.tileFrame, children: items2 };
    const tmp2 = iconURL;
    const tmp7 = closure_8;
    const tmp8 = View;
    if (0 === memo.length) {
      let obj2 = { iconURL, size, radius: num, disabled, onPress: callback };
      tmp10 = closure_7(IconTileCard, obj2);
      tmp9 = closure_7;
    } else {
      tmp9 = closure_7;
      let obj3 = {
        items: memo,
        align: "below",
        children(ref) {
            let obj2;
            const obj = { ref: ref.ref, accessibilityActions: ref.accessibilityActions, onAccessibilityAction: ref.onAccessibilityAction, children: metroImportDefault(IconTileCard, obj2) };
            obj2 = { iconURL, size, radius: num, disabled, onPress: ref.onPress };
            return metroImportDefault(View, obj);
          }
      };
      tmp10 = closure_7(tmp2(tmp3[16]).ContextMenu, obj3);
    }
    items2 = [tmp10, ];
    let tmp9Result = null;
    if (null != iconURL) {
      tmp9Result = null;
      if (!disabled) {
        let obj4 = { style: tmp.editIcon };
        tmp9Result = tmp9(tmp4(tmp3[17]), obj4);
      }
    }
    items2[1] = tmp9Result;
    return tmp7(tmp8, obj);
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
  const tmp = closure_11();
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
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
const PX_4 = nativeDefault.space.PX_4;
let createStyles = createStyles_mod;
value = { nameRow: obj2, tileFrame: { alignSelf: "flex-start" }, tile: { padding: 0, alignItems: "center", justifyContent: "center", overflow: "hidden" }, tileEmpty: { borderStyle: "dashed" }, tileImage: { width: "100%", height: "100%" }, editIcon: rect, nameField: { flex: 1 } };
obj2 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
rect = { position: "absolute", top: -nativeDefault.space.PX_4, right: -nativeDefault.space.PX_4, pointerEvents: "none" };
const unpackModuleId = createStyles(value);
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
      return closure_1_12(...arguments);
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
        return { value: "JSON", done: "+95" };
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
          return { value: "JSON", done: "+95" };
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
          return { value: "JSON", done: "+95" };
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
        const obj = { label: intl.string(iconURL(num[10]).t["MsUY/S"]), IconComponent: iconURL(num[14]).UploadIcon, action };
        intl = iconURL(num[10]).intl;
        items = [obj, ];
        items[1] = { label, IconComponent: iconURL(num[15]).MagicWandIcon, action: tmp };
        const obj2 = { label, IconComponent: iconURL(num[15]).MagicWandIcon, action: tmp };
      }
      return items;
    }, items1)
  };
  return obj;
}
export { ConjureAppIconTile };
export function ConjureAppIdentitySection(nameError) {
  let TextInput;
  let closure_1;
  let description;
  let first;
  let first1;
  let iconURL;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let items3;
  let name;
  let obj4;
  let obj6;
  let onDescriptionChange;
  let onIconChange;
  let onNameChange;
  let tmp4;
  nameError = nameError.nameError;
  let flag = nameError.disabled;
  ({ iconURL, onIconChange, name, onNameChange, description, onDescriptionChange } = nameError);
  if (flag === undefined) {
    flag = false;
  }
  importDefault = undefined;
  const tmp = closure_11();
  [first, tmp4] = react.useState(null);
  [first1, importDefault] = react.useState(80);
  const items = [nameError];
  const callback = react.useCallback((nativeEvent) => {
    if (null == nameError) {
      const _Math = Math;
      closure_1(Math.round(nativeEvent.nativeEvent.layout.height - PX_4));
    }
  }, items);
  const obj = { spacing: nativeDefault.space.PX_8, children: items2 };
  const Stack = nameError(5826).Stack;
  const obj2 = { style: tmp.nameRow, children: items1 };
  items1 = [closure_7(ConjureAppIconTile, { iconURL, size: first1, disabled: flag, onChange: onIconChange, onError: tmp4 }), ];
  const obj3 = { style: tmp.nameField, onLayout: callback, children: closure_7(TextInput, obj4) };
  obj4 = { label: intl.string(_modDef4434.GWBCF9), value: name, onChange: onNameChange, maxLength: nameError(5454).MAX_PROJECT_NAME_LENGTH, disabled: flag, errorMessage: nameError };
  TextInput = nameError(7037).TextInput;
  intl = nameError(1114).intl;
  items1[1] = closure_7(View, obj3);
  items2 = [closure_8(View, obj2), ];
  let tmp14Result = null;
  const tmp9 = closure_9;
  if (null != first) {
    const obj5 = { accessibilityLiveRegion: "polite", children: closure_7(nameError(5827).Text, obj6) };
    obj6 = { variant: "body-xs/normal", color: "text-feedback-critical", children: first };
    tmp14Result = tmp14(tmp13, obj5);
  }
  const obj7 = { children: items3 };
  items2[1] = tmp14Result;
  items3 = [closure_8(Stack, obj), ];
  const obj8 = { label: intl2.string(_modDef4434.ynaGa1), placeholder: intl3.string(_modDef4434["I+3UTL"]), value: description, onChange: onDescriptionChange, maxLength: nameError(5454).MAX_APP_DESCRIPTION_LENGTH, disabled: flag };
  const TextArea = tmp10(7522).TextArea;
  intl2 = tmp10(1114).intl;
  intl3 = tmp10(1114).intl;
  items3[1] = closure_7(TextArea, obj8);
  return closure_8(tmp9, obj7);
}
