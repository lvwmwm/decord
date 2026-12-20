// Module ID: 19550
// Function ID: 19551
// Name: ConjureAttachmentPills
// Dependencies: [19, 17, 21, 5299, 575, 10983, 11029, 11024, 6015, 6926, 1114, 4434, 5827, 2]
// Exports: default

// Module 19550 (ConjureAttachmentPills)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import ConjureAttachmentTypes from "ConjureAttachmentTypes" /* 10983 */;
import conjureAttachmentRequests from "conjureAttachmentRequests" /* 11024 */;
import openConjureNativeImages from "openConjureNativeImages" /* 11029 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let obj2;
let obj3;
const View = react_native.View;
let jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { attachmentPills: obj2, attachmentPill: obj3 };
obj2 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.round, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
let closure_6 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureAttachmentPills.tsx");

export default function ConjureAttachmentPills(projectId) {
  let closure_5;
  projectId = projectId.projectId;
  const attachments = projectId.attachments;
  let memo;
  const tmp = closure_6();
  let closure_2 = tmp;
  const items = [attachments];
  memo = memo.useMemo(() => attachments.filter(ConjureAttachmentTypes.isViewableConjureImage), items);
  const items1 = [projectId, memo];
  let closure_4 = memo.useCallback((index) => {
    const obj = openConjureNativeImages;
    const result = obj.openConjureNativeImages(projectId, memo.map((id) => ({ id: id.id, alt: id.name })), index);
  }, items1);
  const items2 = [projectId];
  jsx = memo.useCallback((arg0) => {
    let obj = conjureAttachmentRequests;
    const attachmentUrl = obj.getAttachmentUrl(projectId, arg0);
    const nextPromise = attachmentUrl.then((result) => {
      const obj = attachments(closure_1_2[8]);
      return obj.openURL(result);
    });
    nextPromise.catch(() => {

    });
  }, items2);
  return <closure_4 style={tmp.attachmentPills}>{attachments.map((id, index) => {
    let Text;
    let intl;
    let intl2;
    let obj2;
    let obj3;
    let obj4;
    let obj6;
    let obj7;
    let tmpResult;
    if (null != id.id) {
      const obj = { style: closure_2.attachmentPill, onPress: obj2.isViewableConjureImage(id) ? (() => closure_4(memo.indexOf(id))) : (() => closure_5(id.id)), accessibilityLabel: intl.formatToPlainString(attachments(closure_2[11]).GtNukg, obj3), children: closure_5(projectId(closure_2[12]).Text, obj4) };
      const Card = projectId(closure_2[9]).Card;
      obj2 = projectId(closure_2[5]);
      intl = projectId(closure_2[10]).intl;
      obj3 = { name: id.name };
      obj4 = { variant: "body-xs/medium", color: "text-default", children: id.name };
      tmpResult = closure_5(Card, obj, id.id);
    } else {
      const obj5 = { style: closure_2.attachmentPill, children: closure_5(Text, obj6) };
      obj6 = { variant: "body-xs/medium", color: "text-muted", children: intl2.formatToPlainString(attachments(closure_2[11]).nd81jR, obj7) };
      Text = projectId(closure_2[12]).Text;
      intl2 = projectId(closure_2[10]).intl;
      const _HermesInternal = HermesInternal;
      obj7 = { name: id.name };
      tmpResult = closure_5(closure_4, obj5, "" + id.name + "-" + index);
    }
    return tmpResult;
  })}</closure_4>;
};
