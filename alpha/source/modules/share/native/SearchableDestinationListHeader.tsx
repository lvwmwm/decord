// Module ID: 9083
// Function ID: 9084
// Name: SearchableDestinationListHeader
// Dependencies: [19, 21, 5242, 575, 1507, 5745, 5755, 1634, 1381, 6891, 9084, 6884, 2]
// Exports: default

// Module 9083 (SearchableDestinationListHeader)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import HeaderShared from "HeaderShared" /* 9084 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let obj2;
let obj3;
let obj4;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { headerLeftContainer: obj2, headerRightContainer: obj3, header: obj4 };
obj2 = { paddingLeft: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingRight: nativeDefault.space.PX_16 };
obj4 = { borderBottomWidth: 0, shadowColor: "transparent", backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
let closure_5 = createStyles(obj);
let result = size.fileFinishedImporting("modules/share/native/SearchableDestinationListHeader.tsx");

export default function SearchableDestinationListHeader(arg0) {
  let focusTitleOnMount;
  let headerCloseButton;
  let headerRight;
  let headerStatusBarHeight;
  let onClose;
  let subtitle;
  let subtitleColor;
  let title;
  ({ subtitle: require, subtitleColor: importDefault, headerStatusBarHeight, onClose, focusTitleOnMount } = arg0);
  ({ title, headerRight } = arg0);
  if (focusTitleOnMount === undefined) {
    focusTitleOnMount = false;
  }
  let ref;
  ref = ref.useRef(null);
  let tmp2 = require;
  const tmp3 = focusTitleOnMount;
  const context = ref.useContext(require("Link").NavigationContext);
  let obj = require("useIsScreenReaderEnabled");
  const isScreenReaderEnabled = obj.useIsScreenReaderEnabled();
  let closure_4 = ref.useRef(false);
  const items = [focusTitleOnMount, context, isScreenReaderEnabled, ref];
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
              const obj = ref(context[6]);
              const result = obj.setAccessibilityFocus(obj2);
            }
          });
        }
      }
    }
  }, items);
  const tmp7 = closure_5();
  const top = require("useSafeAreaInsets")().top;
  const context1 = ref.useContext(require("Link").NavigationRouteContext);
  let obj2 = require("PlatformUtils");
  let isIOSResult = obj2.isIOS();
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
  const obj4 = {
    headerStyle: tmp7.header,
    title,
    headerTitle(children) {
      let tmp2;
      const obj = { title: children.children, titleRef: tmp2, subtitle: require, subtitleColor: importDefault, variant: "heading-md/semibold" };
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
  const Header = tmp2(tmp3[9]).Header;
  const tmp12 = jsx;
  if (null != onClose) {
    const tmp2Result = tmp2(tmp3[11]);
    headerCloseButton = tmp2Result.getHeaderCloseButton(onClose);
  }
  ({ headerLeftContainer: obj3.headerLeftContainerStyle, headerRightContainer: obj3.headerRightContainerStyle } = tmp7);
  if (headerStatusBarHeight == null) {
    let num = 0;
    if (!isIOSResult) {
      num = top;
    }
    headerStatusBarHeight = num + tmp8(tmp3[3]).space.PX_8;
  }
  return tmp12(Header, obj4);
};
