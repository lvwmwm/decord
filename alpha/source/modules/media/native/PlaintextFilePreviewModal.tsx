// Module ID: 12130
// Function ID: 12131
// Name: PlaintextFilePreviewModal
// Dependencies: [5, 32, 19, 17, 1082, 21, 5242, 575, 5809, 12129, 8693, 12131, 5950, 8567, 12133, 5762, 1113, 6701, 12134, 12135, 12136, 12144, 7635, 6884, 10045, 7914, 7908, 12145, 2]
// Exports: default

// Module 12130 (PlaintextFilePreviewModal)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1082 */;
import intl4 from "intl" /* 1113 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import NavigatorHeader from "NavigatorHeader" /* 6884 */;
import CheckmarkSmallIcon2 from "CheckmarkSmallIcon" /* 7635 */;
import openPlaintextFilePreview from "openPlaintextFilePreview" /* 12129 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c0, closure_3, dependencyMap;

let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
function closeModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(openPlaintextFilePreview.PLAINTEXT_FILE_PREVIEW_MODAL_KEY);
}
function PlaintextFilePreviewContent(wordWrap) {
  let Text;
  let fileContents;
  let fileName;
  let hadError;
  let intl;
  let items1;
  let obj11;
  let obj13;
  let obj14;
  let obj3;
  let renderMarkdown;
  let spans;
  let tmp11;
  let url;
  ({ url, fileName, renderMarkdown } = wordWrap);
  wordWrap = wordWrap.wordWrap;
  const tmp = closure_11();
  const tmp2 = fileContents;
  let tmp3 = dependencyMap;
  let obj = fileContents(12133);
  const downloadedFile = obj.useDownloadedFile(url, undefined);
  ({ fileContents, hadError } = downloadedFile);
  let tmp5 = !renderMarkdown;
  const bytesLeft = downloadedFile.bytesLeft;
  if (!renderMarkdown) {
    tmp5 = !hadError;
  }
  const useLinearHighlightLanguage = tmp2(8567).useLinearHighlightLanguage;
  tmp2(8567);
  const parts = fileName.split(".");
  let tmp8 = null;
  const atResult = parts.at(-1);
  if (tmp5) {
    tmp8 = fileContents;
  }
  const linearHighlightLanguage = useLinearHighlightLanguage("syntax_highlighting_file_preview", atResult, tmp8);
  [tmp11, dependencyMap] = _slicedToArray(react.useState(null), 2);
  const items = [fileContents, linearHighlightLanguage];
  const tmp10 = _slicedToArray(react.useState(null), 2);
  const effect = react.useEffect(() => {
    function highlightContents(arg0, arg1) {
      obj(...arguments);
    }
    let obj = function _highlightContents() {
      obj = _asyncToGenerator(async (arg0, contents) => {
        let closure_0 = arg0;
        let c4 = 0;
        let c5 = 0;
        return (async (arg0, value) => {
          let obj4;
          let obj7;
          if (c5 === 2) {
            c5 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              return { value, done: true };
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            try {
              c5 = 2;
              if (0 === c4) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 3;
                  return { value, done: true };
                } else {
                  closure_3 = tmp4;
                  spans = undefined;
                  c4 = 1;
                  c5 = 1;
                  const obj6 = { value: obj7.loadMobileGrammars(), done: false };
                  obj7 = closure_2_0(closure_2_2[13]);
                  return obj6;
                }
              } else {
                if (1 === c4) {
                  if (arg0 === 1) {
                    c5 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c5 = 3;
                    return { value, done: true };
                  } else if (value) {
                    const tmp13 = closure_131_0;
                    if (tmp13) {
                      const obj3 = closure_2_0(closure_2_2[13]);
                      if (obj3.shipsLinearGrammar(closure_0)) {
                        c4 = 2;
                        c5 = 1;
                        const obj9 = { value: obj4.highlightMobileCodeAsync(closure_0, contents), done: false };
                        obj4 = closure_2_0(closure_2_2[13]);
                        return obj9;
                      }
                    }
                  }
                } else if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 3;
                  return { value, done: true };
                } else {
                  spans = value;
                  const tmp7 = closure_131_0;
                  if (tmp7) {
                    obj = { contents, spans };
                    spans(obj);
                  }
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } catch (tmp28) {
              c5 = 3;
              throw tmp28;
            }
          }
        })();
      });
      return obj(...arguments);
    };
    if (null != obj) {
      if (null != c0) {
        c0 = true;
        const tmp3 = highlightContents(tmp, tmp2);
        return () => {
          c0 = false;
        };
      }
    }
  }, items);
  if (null != linearHighlightLanguage) {
    let contents;
    if (tmp11 != null) {
      contents = tmp11.contents;
    }
    if (contents === fileContents) {
      spans = tmp11.spans;
    }
  }
  if (hadError) {
    const obj2 = { style: tmp.errorContainer, children: closure_8(Text, obj3) };
    obj3 = { variant: "body-md/normal", color: "text-muted", children: intl.string(tmp2(1113).t.fEptJP) };
    Text = tmp2(5762).Text;
    intl = tmp2(1113).intl;
    return closure_8(closure_7, obj2);
  } else if (null == fileContents) {
    let obj4 = { style: tmp.loadingContainer, children: closure_8(tmp2(6701).ActivityIndicator, {}) };
    return closure_8(closure_7, obj4);
  } else {
    let obj10;
    const tmp2Result2 = tmp2(12133);
    const bytesLeftNotice = tmp2Result2.getBytesLeftNotice(bytesLeft);
    const obj5 = { variant: "body-sm/normal", color: "text-default", style: tmp.code, selectable: true, children: items1 };
    let tmp15 = fileContents;
    const Text2 = tmp2(5762).Text;
    const tmp29 = closure_9;
    if (null != spans) {
      let obj7 = { text: fileContents, spans, maxRuns: 8192 };
      tmp15 = closure_8(tmp2(12134).HighlightedCodeText, obj7);
    }
    items1 = [tmp15, ];
    let combined = null;
    if ("" !== bytesLeftNotice) {
      const _HermesInternal = HermesInternal;
      combined = "\n" + bytesLeftNotice;
    }
    items1[1] = combined;
    const tmp29Result = tmp29(Text2, obj5);
    if (wordWrap) {
      let obj9 = { style: null, contentContainerStyle: null, children: tmp29Result };
      ({ scroller: obj6.style, scrollerContent: obj6.contentContainerStyle } = tmp);
      obj10 = obj9;
    } else {
      obj10 = { style: tmp.scroller, children: tmp19(tmp20, obj11) };
      obj11 = { horizontal: true, contentContainerStyle: tmp.scrollerContent, children: tmp29Result };
    }
    const tmp19Result = closure_8(closure_6, obj10);
    let tmp19Result2 = tmp19Result;
    if (renderMarkdown) {
      const obj12 = { fallback: tmp19Result, children: closure_8(closure_6, obj13) };
      ({ scroller: obj8.style, scrollerContent: obj8.contentContainerStyle } = tmp);
      obj13 = { style: null, contentContainerStyle: null, children: closure_8(linearHighlightLanguage(12136), obj14) };
      const ErrorBoundary = tmp2(12135).ErrorBoundary;
      obj14 = { text: fileContents, notice: bytesLeftNotice };
      tmp19Result2 = tmp19(ErrorBoundary, obj12, url);
    }
    return tmp19Result2;
  }
}
let _slicedToArray = _slicedToArray_mod;
({ ScrollView: metroRequire, View: metroImportDefault } = react_native);
const Fonts = Constants.Fonts;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
const constants = { PREVIEW: "PREVIEW" };
let createStyles = createStyles_mod;
let obj = { container: obj2, loadingContainer: { flex: 1, alignItems: "center", justifyContent: "center" }, scroller: { flex: 1 }, scrollerContent: obj3, code: { fontFamily: Fonts.CODE_NORMAL }, errorContainer: obj4 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { padding: nativeDefault.space.PX_16 };
obj4 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_16 };
let closure_11 = createStyles(obj);
const result = size.fileFinishedImporting("modules/media/native/PlaintextFilePreviewModal.tsx");

export default function PlaintextFilePreviewModal(url) {
  let closure_2;
  let closure_4;
  let first;
  url = url.url;
  const str = url.fileName;
  first = undefined;
  _slicedToArray = undefined;
  let hasItem;
  const tmp = closure_11();
  dependencyMap = tmp;
  let obj = hasItem;
  [first, _slicedToArray] = hasItem.useState(true);
  const MARKDOWN_LANGUAGES = url(12144).MARKDOWN_LANGUAGES;
  const has = MARKDOWN_LANGUAGES.has;
  const parts = str.split(".");
  hasItem = has(parts.slice(-1)[0]);
  const tmp7 = _slicedToArray(hasItem.useState(true), 2);
  let closure_6 = tmp7[1];
  let closure_7 = tmp8;
  let items = [hasItem, hasItem && tmp7[0], url, first];
  const memo = obj.useMemo(() => {
    let CheckmarkSmallIcon;
    let CheckmarkSmallIcon1;
    let intl;
    let intl2;
    let intl3;
    let items1;
    let items3;
    const tmp2 = hasItem;
    if (tmp2) {
      let obj = {
        label: intl.string(intl4.t.zstmkn),
        trailingIndicator: CheckmarkSmallIcon,
        action() {
            return closure_1_6((arg0) => !arg0);
          }
      };
      intl = intl4.intl;
      CheckmarkSmallIcon = undefined;
      if (closure_7) {
        CheckmarkSmallIcon = CheckmarkSmallIcon2.CheckmarkSmallIcon;
      }
      const items = [obj];
      items1 = items;
    } else {
      items1 = [];
    }
    const items2 = [...items1];
    const tmp12 = closure_7;
    if (tmp12) {
      items3 = [];
    } else {
      let obj2 = {
        label: intl2.string(intl4.t.AMKNT1),
        trailingIndicator: CheckmarkSmallIcon1,
        action() {
            return closure_1_4((arg0) => !arg0);
          }
      };
      intl2 = intl4.intl;
      CheckmarkSmallIcon1 = undefined;
      if (first) {
        CheckmarkSmallIcon1 = CheckmarkSmallIcon2.CheckmarkSmallIcon;
      }
      items3 = [obj2];
    }
    let obj3 = {
      label: intl3.string(intl4.t["1WjMbC"]),
      action() {
        const obj = url(closure_2[10]);
        if (null == obj.isSuspiciousDownload(closure_1_0)) {
          const obj3 = str(closure_2[12]);
          obj3.openURL(closure_1_0);
        } else {
          const obj2 = str(closure_2[11]);
          obj2.show(closure_1_0);
        }
      }
    };
    const arraySpreadResult = HermesBuiltin.arraySpread(items2, items3, tmp11);
    intl3 = intl4.intl;
    items2[arraySpreadResult] = obj3;
    return items2;
  }, items);
  let items1 = [str, memo, hasItem && tmp7[0], tmp.container, url, first];
  const memo1 = obj.useMemo(() => {
    let container;
    let fileName;
    let items;
    let obj3;
    let renderMarkdown;
    let wordWrap;
    let obj = {};
    let obj2 = {
      title: str,
      headerLeft: obj3.getHeaderCloseButton(closeModal),
      headerRight() {
        let obj = {
          items,
          children(ref) {
            let intl;
            ref = ref.ref;
            const merged = Object.assign(ref, Object.assign({ ref: 0 }));
            const obj = { IconComponent: url(container[26]).MoreHorizontalIcon, accessibilityLabel: intl.string(url(container[16]).t.PdRCRg), ref };
            const HeaderActionButton = url(container[25]).HeaderActionButton;
            intl = url(container[16]).intl;
            const merged1 = Object.assign(merged);
            return items(HeaderActionButton, obj);
          }
        };
        return memo(url(container[24]).ContextMenu, obj);
      },
      render() {
        let obj2;
        const obj = { style: container.container, children: memo(PlaintextFilePreviewContent, obj2, url) };
        obj2 = { url, fileName, wordWrap, renderMarkdown };
        return memo(closure_7, obj);
      }
    };
    const PREVIEW = constants.PREVIEW;
    obj[PREVIEW] = obj2;
    obj3 = NavigatorHeader;
    return obj;
  }, items1);
  let obj2 = { screens: memo1, initialRouteName: constants.PREVIEW };
  return memo(url(12145).Modal, obj2);
};
