// Module ID: 9165
// Function ID: 9166
// Name: SearchableDestinationListHeader
// Dependencies: [19, 21, 575, 5865, 5827, 9166, 5299, 1509, 5810, 5820, 1636, 1382, 5848, 6959, 6952, 2]
// Exports: default

// Module 9165 (SearchableDestinationListHeader)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import HeaderShared from "HeaderShared" /* 9166 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let obj2;
let obj3;
let obj4;
const jsx = Fragment.jsx;
let c5 = "heading-md/semibold";
const PX_4 = nativeDefault.space.PX_4;
let createStyles = createStyles_mod;
let obj = { headerLeftContainer: obj2, headerRightContainer: obj3, header: obj4 };
obj2 = { paddingLeft: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingRight: nativeDefault.space.PX_16 };
obj4 = { borderBottomWidth: 0, shadowColor: "transparent", backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
let closure_7 = createStyles(obj);
let result = size.fileFinishedImporting("modules/share/native/SearchableDestinationListHeader.tsx");

export default function SearchableDestinationListHeader(subtitle) {
  let focusTitleOnMount;
  let headerCloseButton;
  let headerRight;
  let headerStatusBarHeight;
  let onClose;
  let subtitleColor;
  let title;
  let variant;
  subtitle = subtitle.subtitle;
  ({ subtitleColor: importDefault, headerStatusBarHeight, onClose, focusTitleOnMount } = subtitle);
  ({ title, headerRight } = subtitle);
  if (focusTitleOnMount === undefined) {
    focusTitleOnMount = false;
  }
  let ref;
  let rounded;
  let obj = ref;
  ref = ref.useRef(null);
  let tmp2 = subtitle;
  const tmp3 = focusTitleOnMount;
  const context = ref.useContext(subtitle(focusTitleOnMount[7]).NavigationContext);
  let obj2 = subtitle(focusTitleOnMount[8]);
  const isScreenReaderEnabled = obj2.useIsScreenReaderEnabled();
  ref.useRef(false);
  let items = [focusTitleOnMount, context, isScreenReaderEnabled, ref];
  const effect = ref.useEffect(() => {
    let ref2;
    const tmp = focusTitleOnMount;
    if (tmp) {
      const tmp2 = isScreenReaderEnabled;
      if (tmp2) {
        let obj = context;
        if (null != context) {
          return obj.addListener("transitionEnd", (data) => {
            const current = data.data.closing || ref2.current || null == ref.current;
            if (!current) {
              ref2.current = true;
              const obj2 = { ref, delay: 300 };
              const obj = ref(context[9]);
              const result = obj.setAccessibilityFocus(obj2);
            }
          });
        }
      }
    }
  }, items);
  const tmp7 = closure_7();
  const header = tmp7;
  const top = require("useSafeAreaInsets")().top;
  const context1 = ref.useContext(subtitle(focusTitleOnMount[7]).NavigationRouteContext);
  const obj3 = subtitle(focusTitleOnMount[11]);
  let isIOSResult = obj3.isIOS();
  const tmp8 = importDefault;
  if (isIOSResult) {
    let presentation;
    if (context1 != null) {
      const params = context1.params;
      if (params != null) {
        presentation = params.presentation;
      }
    }
    isIOSResult = "modal" === presentation;
  }
  if (headerStatusBarHeight == null) {
    let num = 0;
    if (!isIOSResult) {
      num = top;
    }
    headerStatusBarHeight = num + tmp8(tmp3[2]).space.PX_8;
  }
  const tmp2Result = tmp2(tmp3[12]);
  const fontScale = tmp2Result.useFontScale();
  let num2 = 0;
  const tmp2Result4 = tmp2(tmp3[3]);
  const scaleTextLineHeightResult = tmp2Result4.scaleTextLineHeight(rounded, fontScale);
  const minResult = min(scaleTextLineHeightResult, tmp2(tmp3[4]).TextStyleSheet[rounded].lineHeight * tmp2(tmp3[5]).GENERIC_HEADER_TITLE_MAX_FONT_SIZE_MULTIPLIER);
  if (null != subtitle) {
    const GENERIC_HEADER_SUBTITLE_VARIANT = tmp2(tmp3[5]).GENERIC_HEADER_SUBTITLE_VARIANT;
    const _Math = Math;
    const min2 = Math.min;
    const tmp2Result5 = tmp2(tmp3[3]);
    const scaleTextLineHeightResult1 = tmp2Result5.scaleTextLineHeight(GENERIC_HEADER_SUBTITLE_VARIANT, fontScale);
    num2 = min2(scaleTextLineHeightResult1, tmp2(tmp3[4]).TextStyleSheet[GENERIC_HEADER_SUBTITLE_VARIANT].lineHeight * tmp2(tmp3[5]).GENERIC_HEADER_TITLE_MAX_FONT_SIZE_MULTIPLIER);
  }
  rounded = Math.ceil(headerStatusBarHeight + (minResult + num2) + PX_4);
  const items1 = [tmp7.header, rounded];
  const memo = obj.useMemo(() => {
    const items = [header.header, ];
    const obj = { minHeight: rounded };
    items[1] = obj;
    return items;
  }, items1);
  const obj4 = {
    headerStyle: memo,
    title,
    headerTitle(children) {
      let tmp2;
      const obj = { title: children.children, titleRef: tmp2, subtitle, subtitleColor: importDefault, variant };
      tmp2 = undefined;
      const GenericHeaderTitle = HeaderShared.GenericHeaderTitle;
      const tmp = jsx;
      if (focusTitleOnMount) {
        tmp2 = ref;
      }
      return tmp(GenericHeaderTitle, obj);
    },
    headerTitleAlign: "center",
    headerLeft: headerCloseButton,
    headerRight,
    headerLeftContainerStyle: null,
    headerRightContainerStyle: null,
    headerStatusBarHeight
  };
  headerCloseButton = undefined;
  const Header = tmp2(tmp3[13]).Header;
  const tmp18 = header;
  if (null != onClose) {
    const tmp2Result6 = tmp2(tmp3[14]);
    headerCloseButton = tmp2Result6.getHeaderCloseButton(onClose);
  }
  ({ headerLeftContainer: obj7.headerLeftContainerStyle, headerRightContainer: obj7.headerRightContainerStyle } = tmp7);
  return tmp18(Header, obj4);
};
