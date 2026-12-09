// Module ID: 12302
// Function ID: 12303
// Name: GameOrganizationBenefitsCarousel
// Dependencies: [32, 19, 17, 21, 575, 5204, 6819, 5724, 5725, 5716, 671, 10076, 12303, 1113, 12304, 5752, 1091, 1188, 1500, 2]
// Exports: default

// Module 12302 (GameOrganizationBenefitsCarousel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1500 */;
import Text_Text from "Text/Text" /* 5725 */;
import Card_Card from "Card/Card" /* 6819 */;
import GameOrganizationBenefits from "GameOrganizationBenefits" /* 12303 */;
import GameOrganizationBenefitIllustrations from "GameOrganizationBenefitIllustrations" /* 12304 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let metroImportDefault;
let metroRequire;
function BenefitCard(isLast) {
  let Illustration;
  let Stack;
  let items1;
  let obj2;
  let text;
  isLast = isLast.isLast;
  ({ text, Illustration } = isLast);
  const tmp = closure_10(isLast.cardWidth);
  const items = [tmp.card, ];
  let cardSpacing = !isLast;
  const Card = Card_Card.Card;
  if (!isLast) {
    cardSpacing = tmp.cardSpacing;
  }
  items[1] = cardSpacing;
  const obj = { border: "none", radius: 12, style: items, children: metroImportDefault(Stack, obj2) };
  obj2 = { spacing: nativeDefault.space.PX_24, children: items1 };
  Stack = tmp3(5724).Stack;
  items1 = [metroRequire(Illustration, { width: "100%", accessible: false }), metroRequire(Text_Text.Text, { variant: "body-sm/medium", color: "text-subtle", children: text })];
  return metroRequire(Card, obj);
}
function BenefitsCarousel(cardWidth) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let c2;
  let c4;
  let c6;
  let c7;
  let closure_3;
  let closure_5;
  let first;
  let first1;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let prop;
  let tmp15;
  let tmp17;
  let tmp20Result;
  let tmp6;
  cardWidth = cardWidth.cardWidth;
  const displayNoun = cardWidth.displayNoun;
  _slicedToArray = undefined;
  react = undefined;
  closure_5 = undefined;
  c6 = undefined;
  c7 = undefined;
  const sum = cardWidth + PX_12;
  dependencyMap = sum;
  const tmp2 = closure_10(cardWidth);
  [first, _slicedToArray] = react.useState(0);
  [tmp6, c4] = _slicedToArray(react.useState(false), 2);
  const tmp5 = _slicedToArray(react.useState(false), 2);
  [first1, closure_5] = react.useState(false);
  let obj = cardWidth(5716);
  const token = obj.useToken(displayNoun(575).colors.BACKGROUND_SURFACE_HIGH);
  let obj2 = displayNoun(671)(token);
  const alphaResult = obj2.alpha(0);
  const hexResult = alphaResult.hex();
  [tmp15, c6] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  [tmp17, c7] = react.useState(0);
  const obj3 = { style: tmp2.container, children: items5 };
  const obj4 = { style: tmp2.carouselContainer, children: items };
  const obj5 = {
    style: tmp2.carousel,
    width: sum,
    pageIndictor: false,
    scrollViewProps: {
      contentContainerStyle: tmp2.carouselContent,
      onLayout(nativeEvent) {
        return _undefined2(nativeEvent.nativeEvent.layout.width);
      },
      onContentSizeChange(arg0) {
        return _undefined3(arg0);
      },
      onScroll: function handleScroll(nativeEvent) {
        nativeEvent = nativeEvent.nativeEvent;
        const contentOffset = nativeEvent.contentOffset;
        const diff = nativeEvent.contentSize.width - nativeEvent.layoutMeasurement.width;
        _undefined(contentOffset.x > 1);
        closure_5(contentOffset.x >= diff - 1);
        if (diff > 0) {
          let diff1;
          if (contentOffset.x >= diff - 1) {
            diff1 = GameOrganizationBenefits.GAME_ORGANIZATION_BENEFITS.length - 1;
          }
          const _Math = Math;
          const _Math2 = Math;
          const bound = Math.max(diff1, 0);
          closure_3(min(bound, GameOrganizationBenefits.GAME_ORGANIZATION_BENEFITS.length - 1));
        }
        diff1 = Math.round(contentOffset.x / c2);
      },
      scrollEventThrottle: 16,
      snapToInterval: sum,
      snapToAlignment: "start",
      decelerationRate: "fast"
    },
    children: prop.map((key, index) => {
      let intl;
      let message;
      let obj2;
      const obj = { cardWidth, text: intl.formatToPlainString(message, obj2), Illustration: GameOrganizationBenefitIllustrations.GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS[key.key], isLast: index === GameOrganizationBenefits.GAME_ORGANIZATION_BENEFITS.length - 1 };
      message = key.message;
      intl = intl2.intl;
      obj2 = { displayNoun };
      return metroRequire(BenefitCard, obj, key.key);
    })
  };
  _slicedToArray(react.useState(0), 2);
  const tmp21 = displayNoun(10076);
  prop = cardWidth(12303).GAME_ORGANIZATION_BENEFITS;
  items = [c6(tmp21, obj5), , ];
  if (tmp20Result) {
    const obj6 = { colors: items1, start: cardWidth(1091).HorizontalGradient.START, end: cardWidth(1091).HorizontalGradient.END, style: items2, pointerEvents: "none" };
    items1 = [token, hexResult];
    items2 = [, ];
    ({ edgeFade: arr4[0], leftFade: arr4[1] } = tmp2);
    const tmp11Result = displayNoun(5752);
    tmp20Result = c6(tmp11Result, obj6);
  }
  items[1] = tmp20Result;
  let tmp20Result3 = tmp17 > tmp15 && !first1;
  if (tmp20Result3) {
    const obj7 = { colors: items3, start: cardWidth(1091).HorizontalGradient.START, end: cardWidth(1091).HorizontalGradient.END, style: items4, pointerEvents: "none" };
    items3 = [hexResult, token];
    items4 = [, ];
    ({ edgeFade: arr6[0], rightFade: arr6[1] } = tmp2);
    const tmp11Result2 = displayNoun(5752);
    tmp20Result3 = tmp20(tmp11Result2, obj7);
  }
  items[2] = tmp20Result3;
  items5 = [c7(closure_5, obj4), ];
  let tmp20Result4 = null;
  if (cardWidth(12303).GAME_ORGANIZATION_BENEFITS.length > 1) {
    tmp20Result4 = null;
    if (tmp15 > 0) {
      tmp20Result4 = null;
      if (tmp17 > tmp15) {
        const obj8 = { containerStyle: tmp2.pagination, numberOfItems: cardWidth(12303).GAME_ORGANIZATION_BENEFITS.length, currentIndex: first };
        const CarouselPagination = tmp9(1188).CarouselPagination;
        tmp20Result4 = tmp20(CarouselPagination, obj8);
      }
    }
  }
  items5[1] = tmp20Result4;
  return c7(closure_5, obj3);
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const PX_16 = nativeDefault.space.PX_16;
const PX_12 = nativeDefault.space.PX_12;
let closure_10 = createStyles.createStyles((width) => {
  let obj3;
  let obj5;
  let rect;
  const obj = { container: { paddingBottom: nativeDefault.space.PX_24 }, carouselContainer: obj3, edgeFade: rect, leftFade: { left: 0 }, rightFade: { right: 0 }, carousel: { alignItems: "stretch" }, carouselContent: { paddingHorizontal: PX_16 }, card: { padding: nativeDefault.space.PX_16, width, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED }, cardSpacing: obj5, pagination: { paddingBottom: 0 } };
  obj3 = { marginHorizontal: -PX_16 };
  ({ paddingBottom: nativeDefault.space.PX_24 });
  rect = { position: "absolute", top: 0, bottom: 0, width: nativeDefault.space.PX_40 };
  obj5 = { marginRight: PX_12 };
  ({ padding: nativeDefault.space.PX_16, width, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED });
  return obj;
});
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationBenefitsCarousel.tsx");

export default function GameOrganizationBenefitsCarousel(displayNoun) {
  displayNoun = displayNoun.displayNoun;
  const width = useWindowDimensionsDefault().width;
  const obj = { cardWidth: Math.min(0.75 * width, 400), displayNoun };
  return metroRequire(BenefitsCarousel, obj, width);
};
