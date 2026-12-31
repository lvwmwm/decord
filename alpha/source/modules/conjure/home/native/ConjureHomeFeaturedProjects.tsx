// Module ID: 19944
// Function ID: 19945
// Name: ConjureHomeFeaturedProjects
// Dependencies: [19, 17, 21, 575, 8276, 5398, 19919, 7091, 15906, 19923, 5926, 7025, 1114, 4499, 12, 2]

// Module 19944 (ConjureHomeFeaturedProjects)
import _modDef12 from "module_12" /* 12 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5926 */;
import Card_Card from "Card/Card" /* 7025 */;
import _modDef7091 from "module_7091" /* 7091 */;
import inlineStyles2 from "inlineStyles" /* 8276 */;
import LocalSvgDefault from "LocalSvg" /* 15906 */;
import conjureHomeCategoryIconsDefault from "conjureHomeCategoryIcons" /* 19919 */;
import conjureHomeInspirationArt from "conjureHomeInspirationArt" /* 19923 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const conjureHomeInspirationArtDefault = conjureHomeInspirationArt;
const inlineStyles = inlineStyles2;
let importDefault;

let c3;
let closure_4;
let items;
let items1;
let obj3;
let obj4;
let obj5;
let obj6;
let rect;
let size3;
let tmp2;
let tmp8;
const intl2 = tmp8(1114);
const _modDef4499 = tmp2(4499);
({ StyleSheet: c3, View: closure_4 } = react_native);
let Fragment = Fragment_mod;
const jsx = Fragment.jsx;
const jsxs = Fragment.jsxs;
Fragment = Fragment.Fragment;
const PX_12 = nativeDefault.space.PX_12;
const PX_40 = nativeDefault.space.PX_40;
const PX_4 = nativeDefault.space.PX_4;
const sum = PX_40 + 2 * PX_4;
let size = { width: "100%", height: "100%", children: items1 };
const Defs = inlineStyles2.Defs;
const size1 = { id: "cover", x: "0", y: "0", width: "100%", height: "100%", children: items };
const Mask = inlineStyles2.Mask;
items = [jsx(inlineStyles2.Rect, { width: "100%", height: "100%", fill: "white" }), ];
const Rect = inlineStyles2.Rect;
items[1] = <Rect x={PX_12 - PX_4} y="100%" translateY={-sum / 2} width={sum} height={sum} rx={nativeDefault.radii.sm + PX_4} fill="black" />;
items1 = [<Defs>{null}</Defs>, jsx(inlineStyles2.Rect, { width: "100%", height: "100%", mask: "url(#cover)" })];
const maskElement = <inlineStyles width="100%" height="100%">{items1}</inlineStyles>;
let createStyles = createStyles_mod;
let obj2 = { grid: obj3, row: obj4, cell: { flex: 1 }, card: { flex: 1 }, thumbnail: { aspectRatio: 1.8962962962962964, overflow: "hidden", borderTopStartRadius: 15, borderTopEndRadius: 15 }, backdrop: rect, content: obj5, icon: size3, body: obj6 };
obj3 = { gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
rect = { position: "absolute", top: 0, left: 0, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { gap: nativeDefault.space.PX_8, marginTop: -PX_40 / 2, paddingHorizontal: PX_12, paddingBottom: PX_12 };
size3 = { width: PX_40, height: PX_40, borderRadius: nativeDefault.radii.sm, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj6 = { gap: nativeDefault.space.PX_4 };
let closure_9 = createStyles(obj2);
let closure_10 = react.memo(function FeaturedProject(inspiration) {
  let intl;
  let obj11;
  inspiration = inspiration.inspiration;
  const onCopyPrompt = inspiration.onCopyPrompt;
  const tmp = closure_9();
  conjureHomeCategoryIconsDefault[inspiration.category];
  _modDef7091;
  LocalSvgDefault;
  const items = [<tmp7 asset={conjureHomeInspirationArt.CONJURE_HOME_INSPIRATION_BACKDROP} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={tmp.backdrop} />, ];
  LocalSvgDefault;
  items[1] = <tmp9 asset={conjureHomeInspirationArtDefault[inspiration.id]} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />;
  const items1 = [<tmp6 style={tmp.thumbnail} maskElement={maskElement} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">{null}</tmp6>, ];
  ({ size: "md", color: nativeDefault.colors.ICON_STRONG });
  const items2 = [<React3 style={tmp.icon} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">{null}</React3>, ];
  const items3 = [, ];
  items3[0] = jsx(Text_Text.Text, { variant: "body-sm/medium", color: "text-default", lineClamp: 1, children: inspiration.name });
  items3[1] = jsx(Text_Text.Text, { variant: "body-xs/normal", color: "text-subtle", lineClamp: 2, children: inspiration.shortPrompt });
  items2[1] = <React3 style={tmp.body}>{items3}</React3>;
  items1[1] = <React3 style={tmp.content}>{items2}</React3>;
  const tmp10 = <>{items1}</>;
  const Card = Card_Card.Card;
  const tmp5 = jsx;
  if (null == onCopyPrompt) {
    obj11 = { padding: "none", radius: 16, style: tmp.card, children: tmp10 };
    const obj10 = { padding: "none", radius: 16, style: tmp.card, children: tmp10 };
  } else {
    obj11 = {
      padding: "none",
      radius: 16,
      style: tmp.card,
      onPress() {
          return onCopyPrompt(inspiration.fullPrompt);
        },
      accessibilityLabel: "" + inspiration.name + ", " + inspiration.shortPrompt,
      accessibilityHint: intl.string(_modDef4499["6CQjTy"]),
      children: tmp10
    };
    const _HermesInternal = HermesInternal;
    intl = intl2.intl;
  }
  return tmp5(Card, obj11);
});
const memoResult = react.memo(function ConjureHomeFeaturedProjects(onCopyPrompt) {
  let row;
  onCopyPrompt = onCopyPrompt.onCopyPrompt;
  const inspirations = onCopyPrompt.inspirations;
  let tmp = closure_9();
  importDefault = tmp;
  const obj2 = _modDef12;
  const chunkResult = obj2.chunk(inspirations, 2);
  return <closure_4 style={tmp.grid}>{chunkResult.map((arr) => {
    let cell;
    let items;
    const obj = { style: row.row, children: items };
    items = [arr.map((inspiration) => <closure_2_4 key={arg0.id} style={cell.cell}>{null}</closure_2_4>), ];
    let tmp4 = null;
    const tmp = jsxs;
    const tmp3 = row;
    if (arr.length < 2) {
      tmp4 = <tmp2 style={tmp3.cell} />;
    }
    items[1] = tmp4;
    return tmp(React3, obj, arr[0].id);
  })}</closure_4>;
});
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeFeaturedProjects.tsx");

export default memoResult;
