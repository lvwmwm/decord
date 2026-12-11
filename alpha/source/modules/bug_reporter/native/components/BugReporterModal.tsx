// Module ID: 10991
// Function ID: 10992
// Name: BugReporterModal
// Dependencies: [5, 32, 19, 17, 1389, 10990, 21, 5242, 575, 671, 1088, 5809, 1506, 504, 1113, 6884, 6570, 6569, 5953, 10992, 559, 10993, 7914, 11003, 6948, 5958, 1416, 1381, 6582, 11004, 1648, 7455, 5761, 8097, 5762, 6858, 11016, 6865, 1188, 7915, 5776, 6969, 6947, 6856, 5671, 11031, 2125, 6945, 7454, 1364, 11032, 10984, 7368, 2]
// Exports: default

// Module 10991 (BugReporterModal)
import nativeDefault from "native" /* 575 */;
import DurationsDefault from "Durations" /* 1088 */;
import intl15 from "intl" /* 1113 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import FastImageDefault from "FastImage" /* 5958 */;
import UploadDefault from "Upload" /* 6569 */;
import UploadPlatform from "UploadPlatform" /* 6570 */;
import NavigatorHeader from "NavigatorHeader" /* 6884 */;
import TableRadioRow2 from "TableRadioRow" /* 6948 */;
import HeaderActionButton2 from "HeaderActionButton" /* 7914 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import BugReportStore from "BugReportStore" /* 10990 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import module_671 from "module_671" /* 671 */;
import size_mod from "module_2" /* 2 */;

let c5, c6, closure_14, closure_2, dependencyMap, navigation, priority;

let alphaResult;
let c10;
let closure_12;
let metroImportDefault;
let metroRequire;
let rect;
let size;
let unpackModuleId;
function handleClose() {
  BugReportStore.setState({ isReportOpen: false });
  const arr = ModalActionCreatorsDefault;
  arr.pop();
}
class BugCreateScreen {
  constructor(screenshotUri) {
    let Button2;
    let Stack;
    let TableRow;
    let c25;
    let intl;
    let intl10;
    let intl11;
    let intl12;
    let intl13;
    let intl14;
    let intl2;
    let intl3;
    let intl4;
    let intl5;
    let intl6;
    let intl7;
    let intl9;
    let items6;
    let items7;
    let items8;
    let name;
    let obj13;
    let obj18;
    let obj4;
    let priorities;
    let tmp35;
    screenshotUri = screenshotUri.screenshotUri;
    const screenshot = screenshotUri.screenshot;
    let first1;
    let num;
    closure_14 = undefined;
    c25 = undefined;
    let obj = function _pickAttachment() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let mimeType;
        let obj10;
        let obj8;
        if (c6 === 2) {
          c6 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            let filename;
            c6 = 2;
            if (0 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let closure_4 = tmp4;
                let closure_3 = tmp;
                filename = undefined;
                first = undefined;
                size = undefined;
                first1 = undefined;
                const obj14 = filename(size[27]);
                if (obj14.isIOS()) {
                  c5 = 1;
                  c6 = 1;
                  const obj4 = { value: obj10.launchImageLibraryAsync({ mediaType: "mixed", includeBase64: false, selectionLimit: 1 }), done: false };
                  obj10 = mimeType(size[28]);
                  return obj4;
                } else {
                  c5 = 2;
                  c6 = 1;
                  const obj5 = { value: obj8.handleDocumentSelection({ pickMultiple: false }), done: false };
                  obj8 = filename(size[29]);
                  return obj5;
                }
              }
            } else if (1 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                const obj6 = { value, done: true };
                return obj6;
              } else {
                filename = value;
                const assets = filename.assets;
                first = undefined;
                if (assets != null) {
                  first = assets[0];
                }
                let tmp28 = null;
                if (!filename.didCancel) {
                  tmp28 = null;
                  if (null != first) {
                    const obj7 = { uri: first.uri, originalUri: first.uri, platform: filename(size[16]).UploadPlatform.REACT_NATIVE, filename: first.fileName };
                    const merged = Object.assign(first);
                    tmp28 = obj7;
                  }
                }
                c6 = 3;
                const obj9 = { value: tmp28, done: true };
                return obj9;
              }
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              size = value;
              first1 = undefined;
              if (size != null) {
                first1 = size[0];
              }
              let tmp8 = null;
              if (null != first1) {
                obj = { uri: first1.uri, originalUri: first1.uri, platform: filename(size[16]).UploadPlatform.REACT_NATIVE, filename, mimeType, size };
                const name = first1.name;
                filename = name;
                if (name == null) {
                  const str = first1.uri;
                  const parts = str.split("/");
                  filename = parts.at(-1);
                }
                const type = first1.type;
                mimeType = type;
                if (type == null) {
                  mimeType = undefined;
                }
                size = first1.size ?? undefined;
                tmp8 = obj;
              }
              c6 = 3;
              const obj12 = { value: tmp8, done: true };
              return obj12;
            }
          } catch (tmp45) {
            c6 = 3;
            throw tmp45;
          }
        }
      });
      return obj(...arguments);
    };
    obj = function _handleAttachmentSelect() {
      obj = _asyncToGenerator(async function(arg0, value) {
        let closure_1;
        function pickAttachment() {
          return closure_1_26(...arguments);
        }
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            let closure_0;
            let tmp4;
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_0 = undefined;
                tmp4 = undefined;
                c2 = 1;
                c3 = 1;
                const obj4 = { value: pickAttachment(), done: false };
                return obj4;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              closure_0 = value;
              if (null != closure_0) {
                const self = this;
                const self2 = this;
                const tmp10 = new tmp4(c2[17])(closure_0);
                tmp4 = tmp10;
                closure_129_23.current = closure_129_7.length;
                closure_129_8((arg0) => {
                  const items = [];
                  items[HermesBuiltin.arraySpread(items, arg0, 0)] = closure_1_1;
                  return items;
                });
              }
              c3 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp16) {
            c3 = 3;
            throw tmp16;
          }
        }
      });
      return obj(...arguments);
    };
    let tmp = closure_14();
    dependencyMap = tmp;
    const tmp2 = first1(num.useState(""), 2);
    let first = tmp2[0];
    let tmp4 = tmp2[1];
    let tmp5 = first1(num.useState(""), 2);
    first1 = tmp5[0];
    let tmp7 = tmp5[1];
    let tmp8 = first1(num.useState(null), 2);
    num = tmp8[0];
    let tmp9 = tmp8[1];
    let tmp10 = first1(num.useState(""), 2);
    const first2 = tmp10[0];
    let tmp12 = tmp10[1];
    const tmp13 = first1(num.useState([]), 2);
    const first3 = tmp13[0];
    let currentUser = tmp13[1];
    const state = num.useRef(false);
    let tmp14 = first1(num.useState(false), 2);
    const first4 = tmp14[0];
    let closure_11 = tmp14[1];
    const callback = num.useCallback((current) => {
      state.current = current;
      closure_11(current);
    }, []);
    let tmp17 = first1(num.useState(false), 2);
    const first5 = tmp17[0];
    closure_14 = tmp17[1];
    let tmp19 = first1(num.useState(false), 2);
    const first6 = tmp19[0];
    closure_16 = tmp19[1];
    let tmp21 = first1(num.useState(null), 2);
    const first7 = tmp21[0];
    let closure_18 = tmp21[1];
    let tmp23 = first1(num.useState(null), 2);
    const first8 = tmp23[0];
    const setFeature = tmp23[1];
    let tmp25 = screenshotUri;
    obj = screenshotUri(1506);
    navigation = obj.useNavigation();
    num.useRef(null);
    const ref = num.useRef(0);
    let obj2 = screenshotUri(504);
    let items = [currentUser];
    let stateFromStores = obj2.useStateFromStores(items, () => {
      currentUser = currentUser.getCurrentUser();
      let isStaffResult;
      if (currentUser != null) {
        isStaffResult = currentUser.isStaff();
      }
      if (!isStaffResult) {
        let isStaffPersonalResult;
        if (currentUser != null) {
          isStaffPersonalResult = currentUser.isStaffPersonal();
        }
        isStaffResult = isStaffPersonalResult;
      }
      return isStaffResult;
    });
    const items1 = [navigation];
    const effect = num.useEffect(() => {
      let intl;
      let obj2;
      const setOptions = navigation.setOptions;
      obj = { title: intl.string(intl15.t.mCCdwi), headerLeft: obj2.getHeaderCloseButton(handleClose) };
      intl = intl15.intl;
      obj2 = NavigatorHeader;
      setOptions(obj);
    }, items1);
    const items2 = [screenshotUri, screenshot];
    const effect1 = num.useEffect(function() {
      if (null != screenshotUri) {
        obj = { uri: screenshotUri, originalUri: screenshotUri, platform: UploadPlatform.UploadPlatform.REACT_NATIVE };
        const merged = Object.assign(screenshot);
        const self = this;
        const self2 = this;
        let closure_0 = new UploadDefault(obj);
        const tmp9 = new UploadDefault(obj);
        currentUser((arg0) => {
          const items = [];
          items[HermesBuiltin.arraySpread(items, arg0, 0)] = closure_0;
          return items;
        });
      }
    }, items2);
    const items3 = [first1, first8, first, navigation, num, first2, first3, first4, first5, first6, callback];
    const effect2 = num.useEffect(() => {
      function handleSubmit() {
        return obj(...arguments);
      }
      obj = function _handleSubmit() {
        let duration;
        obj = _asyncToGenerator(async (arg0, value) => {
          let intl;
          let intl2;
          function submitReportWithNotifications(arg0, arg1, value) {
            return name(...arguments);
          }
          if (priority === 2) {
            priority = 3;
            const str = "Generator functions may not be called on executing generators";
            throw new TypeError("Generator functions may not be called on executing generators");
          } else {
            const str2 = "BUG_REPORT_SUBMITTING_BUG";
            const flag = true;
            const str3 = "BUG_REPORT_FAILED_TO_SUBMIT";
            const flag2 = false;
            if (tmp3 === 3) {
              if (arg0 === 1) {
                throw value;
              } else if (arg0 === 2) {
                let obj2 = { value, done: true };
                return obj2;
              } else {
                return { value: "IconComponent", done: "IconComponent" };
              }
            } else {
              try {
                let closure_0;
                let timeout;
                let _clearTimeout;
                priority = 2;
                const tmp4 = description;
                if (0 === description) {
                  if (arg0 === 1) {
                    priority = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    priority = 3;
                    let obj3 = { value, done: true };
                    return obj3;
                  } else {
                    closure_0 = undefined;
                    timeout = undefined;
                    closure_2 = undefined;
                    obj = function _submitReportWithNotifications() {
                      obj = c3(function*(arg0, value, arg2) {
                        let intl;
                        let intl2;
                        let obj7;
                        closure_0 = arg0;
                        closure_1 = value;
                        closure_2 = arg2;
                        if (c6 === 2) {
                          c6 = 3;
                          throw new TypeError("Generator functions may not be called on executing generators");
                        } else if (tmp3 === 3) {
                          if (arg0 === 1) {
                            throw value;
                          } else if (arg0 === 2) {
                            const obj2 = { value, done: true };
                            return obj2;
                          } else {
                            return { value: "IconComponent", done: "IconComponent" };
                          }
                        } else {
                          try {
                            let ok;
                            let closure_5;
                            let c4;
                            c6 = 2;
                            if (0 === c5) {
                              if (arg0 === 1) {
                                c6 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c6 = 3;
                                const obj3 = { value, done: true };
                                return obj3;
                              } else {
                                let closure_4 = tmp;
                                let c3 = 1;
                                ok = undefined;
                                const self3 = this;
                                const self4 = this;
                                const tmp58 = new closure_2_1(closure_2_2[20])(closure_2_17, closure_2_18, true);
                                let closure_3 = tmp58;
                                c4 = false;
                                closure_5 = 0;
                                if (closure_5 >= 20) {
                                  let flag3;
                                  if (c4) {
                                    closure_3.succeed();
                                    const obj4 = { text: intl2.string(closure_2_0(closure_2_2[14]).t.jB8yOL), variant: "success", duration };
                                    const open2 = closure_2_1(closure_2_2[18]).open;
                                    const tmp31 = closure_2_1(closure_2_2[18]);
                                    intl2 = closure_2_0(closure_2_2[14]).intl;
                                    open2("BUG_REPORT_BUG_SUBMITTED", obj4);
                                    flag3 = true;
                                  } else {
                                    const obj5 = { text: intl.string(closure_2_0(closure_2_2[14]).t["4t1o0u"]), variant: "critical" };
                                    const open = closure_2_1(closure_2_2[18]).open;
                                    const tmp21 = closure_2_1(closure_2_2[18]);
                                    intl = closure_2_0(closure_2_2[14]).intl;
                                    open("BUG_REPORT_FAILED_TO_SUBMIT", obj5);
                                    flag3 = false;
                                  }
                                  c6 = 3;
                                  const obj6 = { value: flag3, done: true };
                                  return obj6;
                                }
                              }
                            } else if (1 === tmp4) {
                              if (arg0 === 1) {
                                c6 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c6 = 3;
                                const obj8 = { value, done: true };
                                return obj8;
                              } else {
                                ok = undefined;
                                if (ok != null) {
                                  ok = ok.ok;
                                }
                                if (ok) {
                                  c4 = true;
                                } else if (closure_1_15) {
                                  const self = this;
                                  const self2 = this;
                                  const promise = new Promise((arg0) => {
                                    closure_1_3.fail(arg0);
                                  });
                                  c5 = 2;
                                  c6 = 1;
                                  const obj9 = { value: promise, done: false };
                                  return obj9;
                                } else {
                                  c4 = false;
                                }
                              }
                            } else if (arg0 === 1) {
                              c6 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c6 = 3;
                              obj = { value, done: true };
                              return obj;
                            } else {
                              closure_5 = closure_5 + 1;
                            }
                            c5 = 1;
                            c6 = 1;
                            const obj10 = { value: obj7.submitReport(closure_0, closure_1, closure_2), done: false };
                            obj7 = closure_2_0(closure_2_2[21]);
                            return obj10;
                          } catch (tmp45) {
                            c6 = 3;
                            throw tmp45;
                          }
                        }
                      });
                      return obj(...arguments);
                    };
                    if (ref.current) {
                      const tmp52 = closure_1_13;
                      if (tmp52) {
                        const tmp55 = closure_2_1(closure_2_2[18]);
                        let obj5 = { text: intl2.string(handleSubmit(closure_2_2[14]).t.Uuqbcm), variant: "critical", duration };
                        let open = tmp55.open;
                        intl2 = handleSubmit(closure_2_2[14]).intl;
                        let tmp58 = handleSubmit;
                        const openResult = open("BUG_REPORT_SUBMITTING_BUG", obj5);
                        _clearTimeout = duration(true);
                        first8();
                      }
                    } else {
                      closure_1_12(true);
                      if (null == priority) {
                        const tmp44 = closure_2_1(closure_2_2[18]);
                        _clearTimeout = tmp44.open;
                        let obj6 = { text: intl.string(handleSubmit(closure_2_2[14]).t["4t1o0u"]), variant: "critical" };
                        const tmp45 = handleSubmit;
                        intl = handleSubmit(closure_2_2[14]).intl;
                        _clearTimeout("BUG_REPORT_FAILED_TO_SUBMIT", obj6);
                        const tmp51 = closure_1_12(false);
                        priority = 3;
                        let obj7 = { value: undefined, done: true };
                        return obj7;
                      } else {
                        let obj4 = handleSubmit(closure_2_2[19]);
                        _clearTimeout = obj4.getAttachments(closure_1_7);
                        description = 1;
                        priority = 1;
                        let obj8 = { value: _clearTimeout, done: false };
                        return obj8;
                      }
                    }
                  }
                } else if (1 === tmp4) {
                  if (arg0 === 1) {
                    priority = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    priority = 3;
                    let obj9 = { value, done: true };
                    return obj9;
                  } else {
                    closure_0 = value;
                    closure_1_14(false);
                    const _setTimeout = setTimeout;
                    timeout = setTimeout(() => {
                      closure_1_14(true);
                    }, first6);
                    name = 1;
                    let obj10 = { name, priority, description, feature, url };
                    description = 3;
                    priority = 1;
                    const obj11 = { value: submitReportWithNotifications(obj10, { overridePlatformInformation: false }, closure_0), done: false };
                    return obj11;
                  }
                } else if (2 === tmp4) {
                  name = 0;
                  let tmp31 = closure_1_12;
                  const tmp32 = closure_1_12(false);
                  const tmp34 = closure_1_14(false);
                  const _clearTimeout2 = clearTimeout;
                  _clearTimeout = clearTimeout(timeout);
                  throw closure_2;
                } else if (arg0 === 1) {
                  priority = 3;
                  throw value;
                } else if (arg0 === 2) {
                  name = 0;
                  let tmp21 = closure_1_12;
                  const tmp22 = closure_1_12(false);
                  const tmp24 = closure_1_14(false);
                  _clearTimeout = clearTimeout;
                  clearTimeout(timeout);
                  priority = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  closure_2 = value;
                  const tmp6 = closure_2;
                  if (tmp6) {
                    _clearTimeout = duration(true);
                    const tmp10 = first8();
                  }
                  name = 0;
                  const tmp14 = closure_1_12(false);
                  const tmp16 = closure_1_14(false);
                  _clearTimeout = clearTimeout;
                  clearTimeout(timeout);
                }
                priority = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } catch (tmp65) {
                closure_2 = tmp65;
                if (0 === name) {
                  priority = 3;
                  throw tmp65;
                } else {
                  description = 2;
                }
              }
            }
          }
        });
        return obj(...arguments);
      };
      obj = {
        headerRight() {
          let stringResult;
          let tmp8;
          const HeaderActionButton = HeaderActionButton2.HeaderActionButton;
          const tmp = authStore;
          if (first5) {
            const intl2 = tmp2(1113).intl;
            stringResult = intl2.string(tmp2(1113).t["tUu8V+"]);
          } else {
            const intl = tmp2(1113).intl;
            const string = intl.string;
            const t = tmp2(1113).t;
            if (first4) {
              stringResult = string(t.ZiWcJ0);
            } else {
              stringResult = string(t.geKm7t);
            }
          }
          obj = { text: stringResult, textStyle: { maxWidth: null }, onPress: handleSubmit, disabled: tmp8 };
          tmp8 = null == first || "" === tmp7 || null == num || null == first1 || "" === first1;
          if (!tmp8) {
            tmp8 = first4 && !first5;
          }
          return tmp(HeaderActionButton, obj);
        }
      };
      navigation.setOptions(obj);
    }, items3);
    const items4 = [stateFromStores];
    const effect3 = num.useEffect(() => {
      function fetchConfig() {
        return obj(...arguments);
      }
      obj = function _fetchConfig() {
        obj = _asyncToGenerator(async (arg0, value) => {
          let obj2;
          if (c3 === 2) {
            c3 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj3 = { value, done: true };
              return obj3;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            try {
              let closure_0;
              c3 = 2;
              if (0 === c2) {
                if (arg0 === 1) {
                  c3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 3;
                  const obj4 = { value, done: true };
                  return obj4;
                } else {
                  let closure_1 = tmp4;
                  closure_0 = undefined;
                  c2 = 1;
                  c3 = 1;
                  const obj5 = { value: obj2.fetchBugReportConfig(), done: false };
                  obj2 = closure_2_0(closure_2_2[21]);
                  return obj5;
                }
              } else if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                closure_0 = value;
                closure_1_18(closure_0);
                c3 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } catch (tmp12) {
              c3 = 3;
              throw tmp12;
            }
          }
        });
        return obj(...arguments);
      };
      const tmp = stateFromStores;
      if (tmp) {
        fetchConfig();
      }
    }, items4);
    let tmp34 = first1(num.useState(false), 2);
    [tmp35, c25] = tmp34;
    const effect4 = num.useEffect(() => {
      function checkPendingUpdate() {
        return obj(...arguments);
      }
      obj = function _checkPendingUpdate() {
        obj = _asyncToGenerator(async (arg0, value) => {
          let obj2;
          if (c4 === 2) {
            c4 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj3 = { value, done: true };
              return obj3;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            let c2;
            try {
              let closure_0;
              c4 = 2;
              if (0 === c3) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 3;
                  const obj4 = { value, done: true };
                  return obj4;
                } else {
                  let closure_1 = tmp;
                  closure_0 = undefined;
                  c2 = 1;
                  c3 = 2;
                  c4 = 1;
                  const obj5 = { value: obj2.getOtaStatus(), done: false };
                  obj2 = closure_2_1(closure_2_2[23]);
                  return obj5;
                }
              } else {
                if (1 === c3) {
                  c2 = 0;
                } else if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 0;
                  c4 = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  closure_0 = value;
                  const tmp7 = closure_129_0;
                  if (!tmp7) {
                    closure_1_25("pending_restart" === closure_0);
                  }
                  c2 = 0;
                }
                c4 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } catch (tmp13) {
              if (0 === c2) {
                c4 = 3;
                throw tmp13;
              } else {
                c3 = 1;
              }
            }
          }
        });
        return obj(...arguments);
      };
      let c0 = false;
      const tmp = checkPendingUpdate();
      return () => {
        c0 = true;
      };
    }, []);
    const items5 = [first3];
    const effect5 = num.useEffect(() => {
      if (first3.length > ref.current) {
        const current = ref.current;
        if (current != null) {
          current.scrollToEnd();
        }
      }
    }, items5);
    let tmp38 = closure_11;
    let tmp40 = first4;
    let tmp39 = callback;
    let obj3 = { bottomOffset: screenshotUri(7455).TEXT_AREA_HEIGHT, children: tmp38(Stack, obj4) };
    const KeyboardAwareScrollView = screenshotUri(1648).KeyboardAwareScrollView;
    obj4 = { spacing: 24, style: tmp.container, children: items6 };
    let tmp40Result = null;
    Stack = screenshotUri(5761).Stack;
    if (tmp35) {
      let obj5 = { type: "critical", title: intl.string(tmp25(1113).t.cTVCIK), message: intl2.string(tmp25(1113).t.x18RUs), role: "status" };
      const InlineNotice = tmp25(8097).InlineNotice;
      intl = tmp25(1113).intl;
      intl2 = tmp25(1113).intl;
      tmp40Result = tmp40(InlineNotice, obj5);
    }
    items6 = [tmp40Result, , , , , , , ];
    let obj6 = { spacing: 8, children: items7 };
    const Stack2 = tmp25(5761).Stack;
    let obj7 = { variant: "body-sm/semibold", color: "text-subtle", children: intl3.string(tmp25(1113).t.tM969v) };
    let Text = tmp25(5762).Text;
    intl3 = tmp25(1113).intl;
    items7 = [tmp40(Text, obj7), ];
    let obj8 = { children: items8 };
    let obj9 = {
      horizontal: true,
      ref,
      contentContainerStyle: tmp.attachmentCarousel,
      children: first3.map((uri, index) => {
        let Icon;
        let intl2;
        let items;
        let obj5;
        const intl = screenshotUri(closure_2[14]).intl;
        obj = { index: index + 1 };
        const formatToPlainStringResult = intl.formatToPlainString(screenshotUri(closure_2[14]).t.E7JBwL, obj);
        const obj2 = { style: closure_2.attachmentContainer, children: items };
        const obj3 = { accessible: true, accessibilityRole: "image", accessibilityLabel: formatToPlainStringResult, children: first4(screenshot(closure_2[36]), size) };
        size = { uri: uri.item.uri, isImage: uri.isImage, isVideo: uri.isVideo, height: 280, width: 134 };
        items = [first4(first2, obj3), ];
        let closure_0 = uri;
        const obj4 = {
          onPress: () => {
            currentUser((arr) => arr.filter((item) => item !== closure_1_0));
          },
          style: closure_2.closeContainer,
          accessibilityRole: "button",
          accessibilityLabel: intl2.formatToPlainString(screenshotUri(closure_2[14]).t.FxKgb3, { name: formatToPlainStringResult }),
          children: first4(Icon, obj5)
        };
        const PressableOpacity = screenshotUri(closure_2[37]).PressableOpacity;
        intl2 = screenshotUri(closure_2[14]).intl;
        obj5 = { source: screenshot(closure_2[39]), size: screenshotUri(closure_2[38]).Icon.Sizes.REFRESH_SMALL_16, color: screenshot(closure_2[8]).unsafe_rawColors.WHITE };
        Icon = screenshotUri(closure_2[38]).Icon;
        items[1] = first4(PressableOpacity, obj4);
        return closure_11(first2, obj2, uri.id);
      })
    };
    const Card = tmp25(6858).Card;
    items8 = [tmp40(first3, obj9), ];
    let obj10 = {
      text: intl4.string(tmp25(1113).t.HVxmOD),
      onPress: function handleAttachmentSelect() {
        return obj(...arguments);
      }
    };
    const Button = tmp25(5776).Button;
    intl4 = tmp25(1113).intl;
    items8[1] = tmp40(Button, obj10);
    items7[1] = tmp38(Card, obj8);
    items6[1] = tmp38(Stack2, obj6);
    let obj11 = { label: intl5.string(tmp25(1113).t.OZRgjw), placeholder: intl6.string(tmp25(1113).t["6mpW05"]), onChange: tmp4, clearable: true, autoCapitalize: "sentences" };
    const TextInput = tmp25(6969).TextInput;
    intl5 = tmp25(1113).intl;
    intl6 = tmp25(1113).intl;
    items6[2] = tmp40(TextInput, obj11);
    if (stateFromStores) {
      let obj12 = { title: intl7.string(tmp25(1113).t["77VVd8"]), hasIcons: false, children: tmp40(TableRow, obj13) };
      const TableRowGroup = tmp25(6947).TableRowGroup;
      intl7 = tmp25(1113).intl;
      obj13 = {
        disabled: null == first7,
        onPress() {
            obj = ActionSheetActionCreatorsDefault;
            const obj2 = { features: null != first7 ? first7.features : [], feature: first8, setFeature };
            return obj.openLazy(asyncRequire(11031, dependencyMap.paths), "BugReporterFeatureActionSheet", obj2);
          },
        label: name,
        arrow: true
      };
      TableRow = tmp25(6856).TableRow;
      if (null != first8) {
        name = first8.name;
      } else {
        const intl8 = tmp25(1113).intl;
        name = intl8.string(tmp25(1113).t["77VVd8"]);
      }
      stateFromStores = tmp40(TableRowGroup, obj12);
    }
    items6[3] = stateFromStores;
    let obj14 = {
      title: intl9.string(tmp25(1113).t.xMXLda),
      defaultValue: num,
      onChange: tmp9,
      hasIcons: true,
      children: priorities.map((value) => {
        let description;
        let emoji;
        let obj2;
        let obj3;
        let obj4;
        let title;
        let tmp;
        value = value.value;
        ({ title, description, emoji } = value);
        obj = { value, label: title, subLabel: description, icon: authStore(tmp, obj2) };
        const TableRadioRow = TableRadioRow2.TableRadioRow;
        obj2 = { style: closure_2.priorityIcon, source: obj3, resizeMode: "contain" };
        obj3 = { uri: obj4.getEmojiURL({ id: emoji, animated: true, size: 48 }) };
        tmp = FastImageDefault;
        obj4 = AvatarUtils;
        return authStore(TableRadioRow, obj, value);
      })
    };
    const TableRadioGroup = tmp25(6945).TableRadioGroup;
    intl9 = tmp25(1113).intl;
    if (num == null) {
      num = -1;
    }
    const tmp25Result = tmp25(10993);
    priorities = tmp25Result.getPriorities();
    items6[4] = tmp40(TableRadioGroup, obj14);
    const obj15 = { label: intl10.string(tmp25(1113).t["1SplH2"]), placeholder: intl11.string(tmp25(1113).t.CQmAZd), onChange: tmp7, autoCorrect: true, autoCapitalize: "sentences" };
    const TextArea = tmp25(7454).TextArea;
    intl10 = tmp25(1113).intl;
    intl11 = tmp25(1113).intl;
    items6[5] = tmp40(TextArea, obj15);
    const obj16 = { label: intl12.string(tmp25(1113).t["7p5pqh"]), placeholder: intl13.string(tmp25(1113).t.HewMzo), onChange: tmp12, clearable: true };
    const TextInput2 = tmp25(6969).TextInput;
    intl12 = tmp25(1113).intl;
    intl13 = tmp25(1113).intl;
    items6[6] = tmp40(TextInput2, obj16);
    const obj17 = { style: tmp.offButton, children: tmp40(Button2, obj18) };
    obj18 = {
      text: intl14.string(tmp25(1113).t["636e+U"]),
      size: "sm",
      variant: "secondary",
      onPress() {
        let intl;
        obj = screenshotUri(closure_2[49]);
        const result = obj.setDeveloperOptionSettings({ bugReporterEnabled: false });
        const obj2 = screenshot(closure_2[50]);
        obj2.terminate(true);
        state.setState({ isReportOpen: false });
        const arr = screenshot(closure_2[11]);
        arr.pop();
        const obj3 = { text: intl.string(screenshotUri(closure_2[14]).t["J3/feu"]), variant: "success" };
        const open = screenshot(closure_2[18]).open;
        screenshot(closure_2[18]);
        intl = screenshotUri(closure_2[14]).intl;
        open("BUG_REPORT_HAS_BEEN_TURNED_OFF_TEXT", obj3);
      }
    };
    Button2 = tmp25(5776).Button;
    intl14 = tmp25(1113).intl;
    items6[7] = tmp40(first2, obj17);
    const children = [tmp40(KeyboardAwareScrollView, obj3), ];
    let tmp40Result2 = null;
    if (first4) {
      tmp40Result2 = tmp40(function Submitting() {
        let intl;
        let items;
        const tmp = closure_14();
        obj = { style: tmp.submittingOverlay, children: items };
        items = [, ];
        const obj2 = { sticker: first5, animated: true, size: 148 };
        items[0] = first4(screenshot(closure_2[51]), obj2);
        const obj3 = { style: tmp.submittingText, variant: "heading-sm/medium", children: intl.string(screenshotUri(closure_2[14]).t.Uuqbcm) };
        const Text = screenshotUri(closure_2[34]).Text;
        intl = screenshotUri(closure_2[14]).intl;
        items[1] = first4(Text, obj3);
        return closure_11(first2, obj);
      }, {});
    }
    children[1] = tmp40Result2;
    return tmp38(tmp39, { children });
  }
}
({ View: metroRequire, ScrollView: metroImportDefault } = react_native);
({ jsx: c10, jsxs: unpackModuleId, Fragment: closure_12 } = Fragment);
let closure_13 = Object.freeze({ id: "749049128012742676", format_type: 3, name: "Wumpus zipping by on a monowheel" });
let createStyles = createStyles_mod;
let obj = { container: { padding: 16 }, attachmentCarousel: { justifyContent: "center", minWidth: "100%" }, attachmentContainer: { marginHorizontal: 4, marginBottom: 16 }, closeContainer: size, priorityIcon: { width: 24, height: 24 }, offButton: { marginBottom: 24 }, submittingOverlay: rect, submittingText: { marginTop: 8 } };
size = { position: "absolute", top: 6, right: 10, height: 20, width: 20, borderRadius: nativeDefault.radii.round, alignItems: "center", justifyContent: "center", backgroundColor: alphaResult.css() };
createStyles = createStyles.createStyles;
const importDefaultResultResult = module_671(nativeDefault.unsafe_rawColors.BLACK);
alphaResult = importDefaultResultResult.alpha(0.5);
rect = { alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM, bottom: 0, flex: 1, justifyContent: "center", position: "absolute", top: 0, width: "100%" };
const gesture = createStyles(obj);
let closure_15 = 5 * DurationsDefault.Millis.SECOND;
let closure_16 = 10 * DurationsDefault.Millis.SECOND;
let closure_17 = 5 * DurationsDefault.Millis.SECOND;
const MINUTE = DurationsDefault.Millis.MINUTE;
size = size_mod;
let result = size.fileFinishedImporting("modules/bug_reporter/native/components/BugReporterModal.tsx");

export default function BugReportModal(screenshotUri) {
  screenshotUri = screenshotUri.screenshotUri;
  const screenshot = screenshotUri.screenshot;
  const items = [screenshotUri, screenshot];
  const screens = react.useMemo(() => {
    let intl;
    let obj3;
    let obj = { screenshotUri, screenshot };
    const obj2 = { BUG_REPORT_CREATE: obj3 };
    obj3 = {
      title: intl.string(intl15.t.mCCdwi),
      initialParams: obj,
      ignoreKeyboard: true,
      render(arg0) {
        const obj = {};
        const merged = Object.assign(arg0);
        return closure_1_10(closure_1_20, obj);
      }
    };
    intl = intl15.intl;
    return obj2;
  }, items);
  return closure_10(screenshotUri(7368).Navigator, { screens, initialRouteName: "BUG_REPORT_CREATE" });
};
export { BugCreateScreen };
