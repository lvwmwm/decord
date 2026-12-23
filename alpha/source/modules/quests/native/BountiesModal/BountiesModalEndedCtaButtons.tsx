// Module ID: 17579
// Function ID: 17580
// Name: BountiesModalEndedCtaButtons
// Dependencies: [21, 5396, 575, 10067, 1662, 5949, 6859, 17573, 5937, 10069, 6276, 6274, 9943, 1114, 2]
// Exports: default

// Module 17579 (BountiesModalEndedCtaButtons)
import nativeDefault from "native" /* 575 */;
import _modDef1662 from "module_1662" /* 1662 */;
import QuestContent from "QuestContent" /* 6274 */;
import AdCreativeType from "AdCreativeType" /* 6276 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9943 */;
import QuestPlatformUtils from "QuestPlatformUtils" /* 10069 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let closure_5 = createStyles.createStyles(() => {
  const obj = { container: { gap: nativeDefault.space.PX_8 } };
  ({ gap: nativeDefault.space.PX_8 });
  return obj;
});
let closure_6 = { code: "(function BountiesModalEndedCtaButtonsTsx1(){let[withTiming,visible,timingStandard]=this.__closure;return{opacity:withTiming(visible?1:0,timingStandard)};})" };
let result = size.fileFinishedImporting("modules/quests/native/BountiesModal/BountiesModalEndedCtaButtons.tsx");

export default function BountiesModalEndedCtaButtons(bounty) {
  let closure_2;
  let intl;
  let items2;
  let items3;
  let showCloseButton;
  let sourceQuestContent;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let visible;
  bounty = bounty.bounty;
  ({ visible, sourceQuestContent: importDefault, showCloseButton } = bounty);
  const onClose = bounty.onClose;
  if (showCloseButton === undefined) {
    showCloseButton = true;
  }
  let flag = bounty.disabled;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = closure_5();
  let obj = bounty(10067);
  dependencyMap = obj.useGetQuestImpressionId();
  const items = [closure_6, , , ];
  const useAnimatedStyle = bounty(1662).useAnimatedStyle;
  bounty(1662);
  items[1] = bounty(5949).withTiming;
  items[2] = visible;
  items[3] = bounty(6859).timingStandard;
  let c0;
  let c1;
  let c2;
  [tmp5, tmp6, tmp7, tmp8] = items;
  class BountiesModalEndedCtaButtonsTsx1 {
    constructor() {
      let num = 0;
      const tmp = c0;
      if (c1) {
        num = 1;
      }
      const obj = { opacity: tmp(num, c2) };
      return obj;
    }
  }
  const items1 = [tmp6, tmp7, tmp8];
  BountiesModalEndedCtaButtonsTsx1.__closure = items1;
  BountiesModalEndedCtaButtonsTsx1.__workletHash = 17030874897727;
  BountiesModalEndedCtaButtonsTsx1.__initData = tmp5;
  const animatedStyle = useAnimatedStyle(BountiesModalEndedCtaButtonsTsx1);
  bounty(17573);
  if (visible) {
    let obj2 = { style: items2, children: items3 };
    items2 = [tmp.container, animatedStyle];
    const View = _modDef1662.View;
    const obj3 = {
      variant: "primary-overlay",
      text: tmp11.buttonLabel,
      size: "lg",
      disabled: flag,
      onPress() {
          const openAdGameLinkDirectly = QuestPlatformUtils.openAdGameLinkDirectly;
          const obj = { adContentId: bounty.id, adCreativeType: AdCreativeType.AdCreativeType.BOUNTY, cta: bounty.cta };
          const obj2 = { content: QuestContent.QuestContent.VIDEO_MODAL_END_CARD, ctaContent: AnalyticsTypes.QuestContentCTA.OPEN_GAME_LINK, impressionId: closure_2(), sourceQuestContent: importDefault };
          const result = openAdGameLinkDirectly(obj, obj2);
        }
    };
    items3 = [closure_3(bounty(5937).Button, obj3), ];
    let tmp14Result = null;
    const tmp12 = closure_4;
    const tmp14 = closure_3;
    if (showCloseButton) {
      const obj4 = { variant: "secondary-overlay", text: intl.string(bounty(1114).t.cpT0Cq), size: "lg", disabled: flag, onPress: onClose };
      const Button = tmp2(5937).Button;
      intl = tmp2(1114).intl;
      tmp14Result = tmp14(Button, obj4);
    }
    items3[1] = tmp14Result;
    visible = tmp12(View, obj2);
  }
  return visible;
};
