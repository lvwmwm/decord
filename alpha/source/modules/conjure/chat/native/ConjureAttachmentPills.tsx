// Module ID: 19788
// Function ID: 19789
// Name: ConjureAttachmentPills
// Dependencies: [32, 19, 17, 21, 5398, 575, 11214, 1114, 4499, 6122, 11171, 11215, 19789, 19791, 7025, 5926, 2]
// Exports: default

// Module 19788 (ConjureAttachmentPills)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureAttachmentTypes from "ConjureAttachmentTypes" /* 11171 */;
import useConjureAttachmentImage from "useConjureAttachmentImage" /* 11214 */;
import openConjureNativeImages from "openConjureNativeImages" /* 11215 */;
import ConjureNativeVideoAttachmentDefault from "ConjureNativeVideoAttachment" /* 19789 */;
import ConjureNativeAudioAttachmentDefault from "ConjureNativeAudioAttachment" /* 19791 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let set;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let tmp2;
const intl3 = tmp2(1114);
function InlineNativeImage(image) {
  let gone;
  let intl;
  let obj3;
  let obj6;
  let onOpen;
  let projectId;
  let single;
  let src;
  let tmp7Result;
  image = image.image;
  const onGone = image.onGone;
  gone = undefined;
  ({ projectId, single, onOpen } = image);
  let tmp = closure_10();
  const obj = useConjureAttachmentImage;
  const conjureAttachmentImage = obj.useConjureAttachmentImage(projectId, image.id);
  ({ src, gone } = conjureAttachmentImage);
  const items = [gone, image.id, onGone];
  const handleError = conjureAttachmentImage.handleError;
  const effect = react.useEffect(() => {
    const tmp = gone;
    if (tmp) {
      onGone(image.id);
    }
  }, items);
  let tmp7Result2 = null;
  if (!gone) {
    const obj2 = { style: single ? tmp.singleImageWrap : tmp.gridImageWrap, onPress: onOpen, accessibilityRole: "imagebutton", accessibilityLabel: intl.formatToPlainString(_modDef4499.GtNukg, obj3), children: tmp7Result };
    intl = intl3.intl;
    obj3 = { name: image.name };
    const tmp8 = metroRequire;
    const tmp9 = importDefault;
    if (null == src) {
      const obj4 = { style: tmp.placeholder, children: metroImportAll(hasOwnProperty, { size: "small" }) };
      tmp7Result = tmp7(metroImportDefault, obj4);
    } else {
      const obj5 = { source: obj6, style: tmp.image, resizeMode: "cover", onError: handleError };
      obj6 = { uri: src };
      tmp7Result = tmp7(tmp9(6122), obj5);
    }
    tmp7Result2 = tmp7(tmp8, obj2);
  }
  return tmp7Result2;
}
let react = react_mod;
({ ActivityIndicator: hasOwnProperty, Pressable: metroRequire, View: metroImportDefault } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, imageGrid: obj3, singleImageWrap: obj4, gridImageWrap: obj5, image: { width: "100%", height: "100%" }, placeholder: { width: "100%", height: "100%", alignItems: "center", justifyContent: "center" }, attachmentPills: obj6, attachmentPill: { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.round, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 } };
obj2 = { gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
obj4 = { width: "100%", maxWidth: 280, aspectRatio: 1.3333333333333333, borderRadius: nativeDefault.radii.sm, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { width: "48%", aspectRatio: 1.3333333333333333, borderRadius: nativeDefault.radii.sm, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj6 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
({ backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.round, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 });
let closure_10 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureAttachmentPills.tsx");

export default function ConjureAttachmentPills(projectId) {
  let closure_4;
  let inlineAudios;
  let inlineVideos;
  let items3;
  let otherAttachments;
  projectId = projectId.projectId;
  const attachments = projectId.attachments;
  let first;
  react = undefined;
  closure_10 = undefined;
  let tmp = closure_10();
  let closure_2 = tmp;
  let tmp2 = first(react.useState(() => {
    set = new Set();
    return set;
  }), 2);
  first = tmp2[0];
  react = tmp2[1];
  const tmp4 = first(react.useState(() => {
    set = new Set();
    return set;
  }), 2);
  const first1 = tmp4[0];
  let closure_6 = tmp4[1];
  const onGone = react.useCallback((arg0) => {
    let closure_0 = arg0;
    let tmp = closure_4(function(has) {
      let addResult = has;
      const tmp = closure_0;
      if (!has.has(closure_0)) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(has);
        addResult = set.add(tmp);
      }
      return addResult;
    });
  }, []);
  const onFallback = react.useCallback((arg0) => {
    let closure_0 = arg0;
    let tmp = closure_6(function(has) {
      let addResult = has;
      const tmp = closure_0;
      if (!has.has(closure_0)) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(has);
        addResult = set.add(tmp);
      }
      return addResult;
    });
  }, []);
  const items = [attachments, first, first1];
  const memo = react.useMemo(() => {
    const obj = ConjureAttachmentTypes;
    return obj.partitionConjureAttachments(attachments, (arg0) => {
      const hasItem = set.has(arg0);
      const tmp2 = !hasItem && !set2.has(arg0);
      return tmp2;
    });
  }, items);
  const inlineImages = memo.inlineImages;
  ({ inlineVideos, inlineAudios, otherAttachments } = memo);
  const items1 = [projectId, inlineImages];
  closure_10 = react.useCallback((index) => {
    const obj = openConjureNativeImages;
    const result = obj.openConjureNativeImages(projectId, inlineImages.map((id) => ({ id: id.id, alt: id.name })), index);
  }, items1);
  const items2 = [projectId];
  let closure_11 = react.useCallback((id) => {
    const obj = openConjureNativeImages;
    const result = obj.openConjureNativeAttachment(projectId, id);
  }, items2);
  const single = 1 === inlineImages.length;
  let obj = { style: tmp.container, children: items3 };
  let tmp9 = null;
  const tmp7 = inlineImages;
  if (inlineImages.length > 0) {
    let obj2 = {
      style: tmp.imageGrid,
      children: inlineImages.map((image, index) => {
          projectId = index;
          const obj = {
            projectId,
            image,
            single,
            onOpen() {
              return closure_10(index);
            },
            onGone
          };
          return onFallback(closure_11, obj, image.id);
        })
    };
    tmp9 = onFallback(tmp8, obj2);
  }
  items3 = [
    tmp9,
    inlineVideos.map((attachment) => {
      const obj = { projectId, attachment, onGone, onFallback };
      return metroImportAll(ConjureNativeVideoAttachmentDefault, obj, attachment.id);
    }),
    inlineAudios.map((attachment) => {
      const obj = { projectId, attachment, onGone, onFallback };
      return metroImportAll(ConjureNativeAudioAttachmentDefault, obj, attachment.id);
    }),

  ];
  let tmp11 = null;
  if (otherAttachments.length > 0) {
    let tmp12 = onFallback;
    let obj3 = {
      style: tmp.attachmentPills,
      children: otherAttachments.map((id, index) => {
          let Text;
          let intl;
          let intl2;
          let obj2;
          let obj3;
          let obj5;
          let obj6;
          if (null != id.id) {
            let tmp12;
            if (!first.has(id.id)) {
              const obj = {
                style: closure_2.attachmentPill,
                onPress() {
                      return closure_11(id.id);
                    },
                accessibilityLabel: intl.formatToPlainString(attachments(closure_2[8]).GtNukg, obj2),
                children: onFallback(projectId(closure_2[15]).Text, obj3)
              };
              const Card = projectId(closure_2[14]).Card;
              intl = projectId(closure_2[7]).intl;
              obj2 = { name: id.name };
              obj3 = { variant: "body-xs/medium", color: "text-default", children: id.name };
              tmp12 = onFallback(Card, obj, id.id);
            }
            return tmp12;
          }
          const obj4 = { style: closure_2.attachmentPill, children: onFallback(Text, obj5) };
          obj5 = { variant: "body-xs/medium", color: "text-muted", children: intl2.formatToPlainString(attachments(closure_2[8]).nd81jR, obj6) };
          Text = projectId(closure_2[15]).Text;
          intl2 = projectId(closure_2[7]).intl;
          obj6 = { name: id.name };
          tmp12 = onFallback(onGone, obj4, "" + id.name + "-" + index);
        })
    };
    tmp11 = onFallback(tmp8, obj3);
  }
  items3[3] = tmp11;
  return tmp7(onGone, obj);
};
