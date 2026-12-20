// Module ID: 15281
// Function ID: 15282
// Name: UserProfileApplicationWidgetTopHeroLayout
// Dependencies: [32, 19, 17, 7786, 21, 5299, 575, 15282, 8958, 15324, 15325, 15328, 2]
// Exports: default

// Module 15281 (UserProfileApplicationWidgetTopHeroLayout)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 7786 */;
import UserProfileSharedStyles from "UserProfileSharedStyles" /* 8958 */;
import _mod15282 from "module_15282" /* 15282 */;
import UserProfileApplicationWidgetFieldUtils from "UserProfileApplicationWidgetFieldUtils" /* 15324 */;
import UserProfileApplicationWidgetHeroImageDefault from "UserProfileApplicationWidgetHeroImage" /* 15328 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let size;
const View = react_native.View;
const CARD_PADDING = Constants.CARD_PADDING;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { root: { position: "relative" }, contentRow: obj2, compactContentRow: { minHeight: 108 }, heroText: obj3, heroImageColumn: { flex: 1, alignItems: "flex-end" }, heroImageSkeleton: size, heroImagePositioner: { position: "absolute", left: "50%", right: -CARD_PADDING, top: -CARD_PADDING, bottom: 0, overflow: "hidden" }, compactHeroImageSkeleton: { marginBottom: 0 }, compactHeroImagePositioner: { bottom: -CARD_PADDING } };
obj2 = { flexDirection: "row", gap: nativeDefault.space.PX_12, minHeight: 140 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, minWidth: 120, gap: nativeDefault.space.PX_4, justifyContent: "center" };
size = { width: 86, height: 86, marginTop: nativeDefault.space.PX_12, marginBottom: nativeDefault.space.PX_16 };
let closure_8 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/application_widget/native/UserProfileApplicationWidgetTopHeroLayout.tsx");

export default function UserProfileApplicationWidgetTopHeroLayout(disableInteraction) {
  let c0;
  let c1;
  let compact;
  let header;
  let items1;
  let items3;
  let items4;
  let numberFormat;
  let resolveFieldValue;
  let tmp19Result;
  let tmp3;
  let tmp5;
  let topConfig;
  ({ header, topConfig, resolveFieldValue, numberFormat, compact } = disableInteraction);
  if (compact === undefined) {
    compact = false;
  }
  let flag = disableInteraction.disableInteraction;
  if (flag === undefined) {
    flag = false;
  }
  c0 = undefined;
  c1 = undefined;
  const tmp = closure_8();
  [tmp3, c0] = _slicedToArray(react.useState(), 2);
  const tmp2 = _slicedToArray(react.useState(), 2);
  [tmp5, c1] = react.useState();
  let tmp19Result3 = null != tmp3;
  _slicedToArray(react.useState(), 2);
  const callback = react.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    _undefined(layout.width);
    _undefined2(layout.height);
  }, []);
  if (tmp19Result3) {
    tmp19Result3 = null != tmp5;
  }
  const obj = _mod15282;
  const textComponentValues = obj.resolveTextComponentValues(topConfig.components.title, resolveFieldValue, numberFormat, true);
  const obj2 = _mod15282;
  const textComponentValues1 = obj2.resolveTextComponentValues(topConfig.components.subtitle_1, resolveFieldValue, numberFormat);
  const obj3 = _mod15282;
  const textComponentValues2 = obj3.resolveTextComponentValues(topConfig.components.subtitle_2, resolveFieldValue, numberFormat);
  const hero_image = topConfig.components.hero_image;
  let image;
  const obj4 = _mod15282;
  const textComponentValues3 = obj4.resolveTextComponentValues(topConfig.components.subtitle_3, resolveFieldValue, numberFormat);
  if (hero_image != null) {
    image = hero_image.fields.image;
  }
  const items = [_mod15282.ResolvedValueType.MEDIA];
  const fieldValue = resolveFieldValue(image, items);
  const obj5 = { style: tmp.root, children: items1 };
  items1 = [header, , ];
  const items2 = [tmp.contentRow, ];
  let compactContentRow = compact;
  const tmp8Result = UserProfileSharedStyles;
  const userProfileCardRadius = tmp8Result.useUserProfileCardRadius();
  if (compact) {
    compactContentRow = tmp.compactContentRow;
  }
  const obj6 = { style: items2, children: items4 };
  items2[1] = compactContentRow;
  const obj7 = { style: tmp.heroText, children: items3 };
  items3 = [metroRequire(UserProfileApplicationWidgetFieldUtils.FieldText, { field: textComponentValues, variant: "body-lg/medium", color: "text-default", disableInteraction: flag }), metroRequire(UserProfileApplicationWidgetFieldUtils.FieldText, { field: textComponentValues1, variant: "body-sm/normal", color: "text-muted", disableInteraction: flag }), metroRequire(UserProfileApplicationWidgetFieldUtils.FieldText, { field: textComponentValues2, variant: "body-sm/normal", color: "text-muted", disableInteraction: flag }), metroRequire(UserProfileApplicationWidgetFieldUtils.FieldText, { field: textComponentValues3, variant: "body-sm/normal", color: "text-muted", disableInteraction: flag })];
  items4 = [metroImportDefault(View, obj7), ];
  const obj8 = { style: tmp.heroImageColumn, children: tmp19Result };
  tmp19Result = null == fieldValue || !tmp19Result3;
  if (tmp19Result) {
    const items5 = [tmp.heroImageSkeleton, ];
    let compactHeroImageSkeleton = compact;
    const ImageSkeleton = tmp8(15325).ImageSkeleton;
    if (compact) {
      compactHeroImageSkeleton = tmp.compactHeroImageSkeleton;
    }
    const obj9 = { style: items5 };
    items5[1] = compactHeroImageSkeleton;
    tmp19Result = tmp19(ImageSkeleton, obj9);
  }
  items4[1] = metroRequire(View, obj8);
  items1[1] = metroImportDefault(View, obj6);
  let tmp19Result4 = null != fieldValue;
  if (tmp19Result4) {
    const items6 = [tmp.heroImagePositioner, , ];
    if (compact) {
      compact = tmp.compactHeroImagePositioner;
    }
    items6[1] = compact;
    let tmp22 = null != header;
    if (tmp22) {
      tmp22 = { borderTopRightRadius: userProfileCardRadius };
      const obj10 = { borderTopRightRadius: userProfileCardRadius };
    }
    const obj11 = { style: items6, pointerEvents: "none", onLayout: callback, children: tmp19Result3 };
    items6[2] = tmp22;
    if (tmp19Result3) {
      size = { media: fieldValue.media, width: tmp3, height: tmp5 };
      tmp19Result3 = tmp19(UserProfileApplicationWidgetHeroImageDefault, size);
    }
    tmp19Result4 = tmp19(tmp18, obj11);
  }
  items1[2] = tmp19Result4;
  return metroImportDefault(View, obj5);
};
