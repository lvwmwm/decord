// Module ID: 15209
// Function ID: 15210
// Name: useConjureCopyTooltip
// Dependencies: [19, 11353, 5407, 1114, 4499, 8947, 2]
// Exports: default

// Module 15209 (useConjureCopyTooltip)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import conjureCopyNotice2 from "conjureCopyNotice" /* 11353 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let react = react_mod;
let result = size.fileFinishedImporting("modules/conjure/remix/native/useConjureCopyTooltip.tsx");

export default function useConjureCopyTooltip(ref, focused) {
  focused = focused.focused;
  const position = focused.position;
  let conjureCopyNotice;
  react = undefined;
  focused = undefined;
  let onPress;
  let tmp = focused;
  let tmp2 = conjureCopyNotice;
  let obj = focused(conjureCopyNotice[1]);
  conjureCopyNotice = obj.useConjureCopyNotice();
  let obj2 = react;
  react = react.useRef(null);
  const items = [focused];
  const effect = react.useEffect(() => {
    if (focused) {
      const obj = conjureCopyNotice2;
      return obj.registerConjureCopyTooltipAnchor();
    }
  }, items);
  const obj3 = focused(conjureCopyNotice[1]);
  const isViewingConjureCopyDestination = obj3.useIsViewingConjureCopyDestination(conjureCopyNotice);
  const items1 = [conjureCopyNotice, isViewingConjureCopyDestination];
  const effect1 = react.useEffect(() => {
    let tmp2 = null != conjureCopyNotice;
    const tmp = conjureCopyNotice;
    if (tmp2) {
      tmp2 = isViewingConjureCopyDestination;
    }
    if (tmp2) {
      const obj = conjureCopyNotice2;
      const result = obj.dismissConjureCopyNotice(tmp.id);
    }
  }, items1);
  if (focused) {
    focused = null != conjureCopyNotice;
  }
  if (focused) {
    focused = !isViewingConjureCopyDestination;
  }
  const items2 = [focused, conjureCopyNotice];
  const effect2 = obj2.useEffect(() => {
    const tmp = focused && null != conjureCopyNotice && ref.current !== conjureCopyNotice.id;
    if (tmp) {
      ref.current = conjureCopyNotice.id;
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl2.intl;
      const obj = { projectName: conjureCopyNotice.name };
      announce(intl.formatToPlainString(_modDef4499.I4jK43, obj), "polite");
    }
  }, items2);
  const items3 = [conjureCopyNotice];
  onPress = obj2.useCallback(() => {
    if (null != conjureCopyNotice) {
      const obj = conjureCopyNotice2;
      const result = obj.dismissConjureCopyNotice(tmp.id);
    }
  }, items3);
  const items4 = [focused, position, conjureCopyNotice, onPress];
  const memo = obj2.useMemo(() => {
    let str;
    const obj = { visible: focused, position, label: str, onPress };
    str = "";
    if (null != conjureCopyNotice) {
      const intl = intl2.intl;
      const obj2 = { projectName: tmp.name };
      str = intl.formatToPlainString(_modDef4499.I4jK43, obj2);
    }
    return obj;
  }, items4);
  const tmpResult = tmp(tmp2[5]);
  const tooltip = tmpResult.useTooltip(ref, memo);
};
