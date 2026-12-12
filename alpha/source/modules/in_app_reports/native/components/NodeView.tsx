// Module ID: 8331
// Function ID: 8332
// Name: NodeView
// Dependencies: [32, 19, 17, 5765, 5093, 5176, 8332, 8330, 1071, 1082, 21, 5244, 575, 6719, 5795, 5762, 5241, 5975, 504, 8333, 8334, 1506, 5745, 5755, 8327, 8323, 5621, 8336, 8344, 8345, 7625, 8411, 8412, 8413, 8414, 14983, 14984, 15117, 15118, 15119, 15120, 15121, 15124, 15125, 15126, 15130, 15131, 15132, 15133, 15134, 15128, 15135, 15136, 15137, 15140, 2]
// Exports: default

// Module 8331 (NodeView)
import nativeDefault from "native" /* 575 */;
import Constants2 from "Constants" /* 1082 */;
import ColorUtils from "ColorUtils" /* 5241 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5621 */;
import Text_Text from "Text/Text" /* 5762 */;
import CustomMarkupAll from "CustomMarkup" /* 5795 */;
import CircleInformationIcon from "CircleInformationIcon" /* 5975 */;
import reactDefault from "react" /* 6719 */;
import MenuTypes from "MenuTypes" /* 8323 */;
import InAppReportsConstants from "InAppReportsConstants" /* 8330 */;
import MenuConstants from "MenuConstants" /* 8332 */;
import InAppReportsOptionRowDefault from "InAppReportsOptionRow" /* 8333 */;
import ArrowDefault from "Arrow" /* 8334 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import DevSettingsStore from "DevSettingsStore" /* 5765 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import PermissionStore from "PermissionStore" /* 5176 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, navigation;

let closure_14;
let closure_16;
let closure_17;
let map1;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
function HeaderView(node) {
  let description;
  let header;
  let items;
  let subheader;
  ({ header, subheader, description } = node.node);
  const headerRef = node.headerRef;
  const tmp = closure_18();
  let obj = { style: tmp.headerContainer, children: items };
  let tmp6 = null != header;
  const tmp3 = reactDefault(() => {
    const obj = CustomMarkupAll;
    return obj.getParser();
  });
  const tmp4 = authStore4;
  const tmp5 = metroRequire;
  if (tmp6) {
    tmp6 = "" !== header;
  }
  if (tmp6) {
    const obj2 = { ref: headerRef, style: tmp.header, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", accessibilityRole: "header", children: header };
    tmp6 = authStore3(Text_Text.Text, obj2);
  }
  items = [tmp6, , ];
  let tmp9 = null;
  if (null != subheader) {
    tmp9 = null;
    if (subheader.length > 0) {
      const obj3 = { style: tmp.subheader, variant: "body-md/medium", color: "text-default", children: tmp3(subheader) };
      const Text = Text_Text.Text;
      tmp9 = authStore3(Text, obj3);
    }
  }
  items[1] = tmp9;
  let tmp12 = null;
  if (null != description) {
    tmp12 = null;
    if (description.length > 0) {
      const obj4 = { style: tmp.description, variant: "body-xs/medium", color: "text-default", children: description };
      tmp12 = authStore3(Text_Text.Text, obj4);
    }
  }
  items[2] = tmp12;
  return tmp4(tmp5, obj);
}
function InfoView(node) {
  let Text;
  let items;
  let items1;
  let obj3;
  let obj6;
  const info = node.node.info;
  const tmp = closure_18();
  let tmp4 = null;
  if (null != info) {
    let obj = { style: items, children: items1 };
    items = [tmp.infoBox, ];
    const obj2 = { backgroundColor: obj3.hexWithOpacity(tmp.infoBox.backgroundColor, 0.1) };
    items[1] = obj2;
    obj3 = ColorUtils;
    const obj4 = { size: "md", color: tmp.infoBox.backgroundColor };
    items1 = [authStore3(CircleInformationIcon.CircleInformationIcon, obj4), ];
    const obj5 = { style: tmp.infoBoxText, children: authStore3(Text, obj6) };
    obj6 = { variant: "body-sm/normal", color: "interactive-text-active", includeFontPadding: true, children: tmp3(info) };
    Text = Text_Text.Text;
    items1[1] = authStore3(metroRequire, obj5);
    tmp4 = authStore4(metroRequire, obj);
  }
  return tmp4;
}
function ChildItem(child) {
  let closure_1;
  let report_type;
  let tmp3;
  let tmp4;
  child = child.child;
  const nodeMap = child.nodeMap;
  importDefault = Object.assign(child, Object.assign({ child: 0, nodeMap: 0 }));
  [tmp3, tmp4] = child;
  const tmp = closure_18();
  _slicedToArray(child, 2);
  const first = _slicedToArray(react.useState(() => () => closure_1_1.onPress(child)), 1)[0];
  const items = [DevSettingsStore];
  const obj = child(504);
  let stateFromStores = obj.useStateFromStores(items, () => DevSettingsStore.get("iar_show_report_sub_type_labels"));
  const tmp6 = child;
  if (nodeMap[tmp4] != null) {
    report_type = tmp9.report_type;
  }
  const obj2 = { label: tmp3, trailing: closure_16(ArrowDefault, {}), onPress: first, accessibilityRole: "button", children: stateFromStores };
  const tmp11 = InAppReportsOptionRowDefault;
  if (stateFromStores) {
    stateFromStores = null != report_type;
  }
  if (stateFromStores) {
    const obj3 = { style: tmp.debugText, variant: "body-xs/normal", color: "text-muted", children: report_type };
    stateFromStores = tmp10(tmp6(5762).Text, obj3);
  }
  return closure_16(tmp11, obj2);
}
function ChildrenView(node) {
  let nodeMap;
  let onPress;
  let require;
  let tmp;
  const children = node.node.children;
  ({ onSelectChild: require, nodeMap: importDefault } = node);
  let tmp2 = null;
  if (null != children) {
    tmp2 = null;
    if (0 !== children.length) {
      let obj = {
        style: tmp.childrenContainer,
        children: children.map((child) => {
              const tmp = _slicedToArray(child, 2);
              const obj = { child, nodeMap: importDefault, onPress: require };
              return authStore3(ChildItem, obj, "" + tmp[0] + "+" + tmp[1]);
            })
      };
      tmp2 = closure_16(closure_6, obj);
    }
  }
  return tmp2;
}
function NullComponent() {
  return null;
}
let _slicedToArray = _slicedToArray_mod;
({ View: metroRequire, ScrollView: metroImportDefault } = react_native);
const REMEDIATION_ELEMENT_TYPES = MenuConstants.REMEDIATION_ELEMENT_TYPES;
const IN_APP_REPORTS_NODE = InAppReportsConstants.IN_APP_REPORTS_NODE;
({ AnalyticEvents: map1, ChannelTypes: closure_14 } = Constants);
const Permissions = Constants2.Permissions;
({ jsx: closure_16, jsxs: closure_17 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, scrollView: { flex: 1, alignSelf: "stretch", marginTop: 24 }, childrenContainer: obj3, headerContainer: { alignSelf: "stretch", marginBottom: 24, paddingHorizontal: 16 }, header: { marginBottom: 8, textAlign: "center" }, subheader: { lineHeight: 20, marginBottom: 8, textAlign: "center" }, description: { lineHeight: 16, marginBottom: 8, textAlign: "center" }, infoBox: obj4, infoBoxText: { flex: 1, marginStart: 8 }, debugText: { marginTop: 4, lineHeight: 16 } };
obj2 = { flex: 1, alignSelf: "stretch", justifyContent: "flex-start", alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, marginTop: 30 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, alignSelf: "stretch", paddingHorizontal: 16, gap: nativeDefault.space.PX_8, marginBottom: nativeDefault.space.PX_8 };
obj4 = { alignSelf: "stretch", alignItems: "center", backgroundColor: nativeDefault.unsafe_rawColors.BLUE_345, borderRadius: nativeDefault.radii.xs, borderColor: nativeDefault.unsafe_rawColors.BLUE_345, borderWidth: 1, padding: 8, flexDirection: "row", marginBottom: 16, marginHorizontal: 16 };
let closure_18 = createStyles(obj);
let result = size.fileFinishedImporting("modules/in_app_reports/native/components/NodeView.tsx");

export default function NodeView(node) {
  let body;
  let closure_13;
  let closure_15;
  let closure_17;
  let closure_4;
  let elements16;
  let elements17;
  let elements18;
  let elements19;
  let elements26;
  let elements6;
  let first;
  let first1;
  let first2;
  let history;
  let items10;
  let items8;
  let onNavigate;
  let ref;
  let reportId;
  let reportSubType;
  let tmp14;
  _require = node;
  let tmp = closure_18();
  let tmp2 = _require;
  let tmp3 = ref;
  let obj = require("useNavigation");
  navigation = obj.useNavigation();
  let obj2 = require("useIsScreenReaderEnabled");
  const isScreenReaderEnabled = obj2.useIsScreenReaderEnabled();
  ref = node.useRef(null);
  _slicedToArray = node.useRef(false);
  let items = [navigation, isScreenReaderEnabled];
  const effect = node.useEffect(() => {
    let closure_1;
    let ref2;
    const tmp = isScreenReaderEnabled;
    if (tmp) {
      function focusHeader() {
        if (!ref2.current) {
          tmp.current = true;
          const obj2 = { ref, delay: 300 };
          const obj = node(ref[23]);
          const result = obj.setAccessibilityFocus(obj2);
        }
      }
      let closure_0 = navigation.addListener("transitionEnd", (data) => {
        data = data.data;
        let closing;
        if (data != null) {
          closing = data.closing;
        }
        if (true !== closing) {
          if (!ref2.current) {
            ref2.current = true;
            const obj2 = { ref, delay: 300 };
            const obj = node(ref[23]);
            const result = obj.setAccessibilityFocus(obj2);
          }
        }
      });
      const _setTimeout = setTimeout;
      navigation = setTimeout(focusHeader, 500);
      return () => {
        closure_0();
        clearTimeout(closure_1);
      };
    }
  }, items);
  node = node.node;
  const reportType = node.reportType;
  ({ reportSubType, history } = node);
  const nodeMap = node.nodeMap;
  const closeModal = node.closeModal;
  const onSubmit = node.onSubmit;
  ({ reportId, onNavigate } = node);
  let items1 = [reportType];
  const addOnCloseCallback = node.addOnCloseCallback;
  const memo = node.useMemo(() => {
    let channel_id;
    if ("message" === reportType.name) {
      channel_id = reportType.record.channel_id;
    }
    return channel_id;
  }, items1);
  const elements1 = node.elements;
  const checkbox = "checkbox";
  const found = elements1.find((type) => type.type === skip_str);
  const elements2 = node.elements;
  const text_line_resource = "text_line_resource";
  const found1 = elements2.find((type) => type.type === skip_str);
  const elements3 = node.elements;
  const text_str = "text";
  const found2 = elements3.find((type) => type.type === skip_str);
  const REPORT_TO_MOD = require("ReportMenuType").ReportMenuTypeSets.REPORT_TO_MOD;
  const hasItem = REPORT_TO_MOD.has(reportType.name);
  [tmp14, closure_13] = _slicedToArray(node.useState(false), 2);
  const tmp13 = _slicedToArray(node.useState(false), 2);
  [first, closure_15] = node.useState(false);
  [first1, closure_17] = node.useState(() => ({}));
  [first2, closure_18] = node.useState(false);
  const items2 = [node, found, first1];
  const callback = node.useCallback((destination) => {
    let tmp2;
    const obj = { nodeRef: node.id, destination, multiSelect: tmp2 };
    tmp2 = undefined;
    if (null != found) {
      tmp2 = { name: tmp.name, state: first1 };
      const obj2 = { name: tmp.name, state: first1 };
    }
    return obj;
  }, items2);
  const items3 = [found];
  const effect1 = node.useEffect(() => {
    if (null != found) {
      const data = found.data;
      if (null != data) {
        function _loop(arg0, arg1) {
          closure_0 = arg0;
          let closure_1 = arg1;
          if (true === closure_0) {
            closure_17((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[closure_0] = closure_1;
              return obj;
            });
          }
        }
        const tmp2 = data[Symbol.iterator]();
        while (tmp2 !== undefined) {
          let tmp7 = closure_4(tmp4, 4);
          let closure_0 = tmp7[3];
          let _loopResult = _loop(tmp7[0], tmp7[1]);
          continue;
        }
      }
    }
  }, items3);
  const items4 = [navigation, node];
  const effect2 = node.useEffect(() => navigation.addListener("beforeRemove", () => {
    onNavigate = onNavigate.onNavigate;
    if (onNavigate != null) {
      onNavigate("..");
    }
  }), items4);
  const items5 = [node.is_auto_submit, first, onSubmit, node.id];
  const effect3 = node.useEffect(() => {
    let items;
    const is_auto_submit = node.is_auto_submit && !first;
    if (is_auto_submit) {
      closure_15(true);
      const obj = { nodeRef: node.id, destination: items };
      items = ["", node.id];
      onSubmit(obj);
    }
  }, items5);
  const items6 = [node, nodeMap, navigation, history, onNavigate, closeModal, reportType, callback];
  const callback1 = node.useCallback((arg0) => {
    let items1;
    const tmp3 = nodeMap[_slicedToArray(undefined, arg0, 2)[1]];
    if (null == tmp3) {
      closeModal();
    } else {
      const elements = tmp3.elements;
      const skip_str = "skip";
      if (null != elements.find((type) => type.type === skip_str)) {
        const button = tmp3.button;
        let type;
        if (button != null) {
          type = button.type;
        }
        if ("next" === type) {
          const items = ["", tmp3.button.target];
          return callback1(items);
        }
      }
      if (reportType.name === MenuTypes.ReportNames.MESSAGE) {
        const id = tmp5.record.id;
        const obj2 = { message_id: id, content_type: reportType.name, report_sub_type: tmp3.report_type, current_node: node.id, next_node: tmp3.id };
        const obj = AppAnalyticsUtilsDefault;
        obj.trackWithMetadata(map1.IAR_NAVIGATE, obj2);
      }
      const obj3 = { node: tmp3, history: items1 };
      items1 = [];
      items1[HermesBuiltin.arraySpread(items1, history, 0)] = tmp2;
      navigation.push(IN_APP_REPORTS_NODE, obj3);
      if (onNavigate != null) {
        tmp17(tmp3.key);
      }
    }
  }, items6);
  const items7 = [node, history, navigation];
  const effect4 = node.useEffect(() => {
    const button = node.button;
    let type;
    const tmp = node;
    if (button != null) {
      type = button.type;
    }
    let tmp3 = "done" === type;
    if (!tmp3) {
      const button2 = tmp.button;
      let type1;
      if (button2 != null) {
        type1 = button2.type;
      }
      tmp3 = "cancel" === type1;
    }
    if (!tmp3) {
      tmp3 = 0 === history.length;
    }
    if (tmp3) {
      const obj = { headerLeft: NullComponent };
      navigation.setOptions(obj);
    }
  }, items7);
  const callback2 = node.useCallback((getChannelId) => {
    const channel = closeModal.getChannel(getChannelId.getChannelId());
    let tmp2 = null != channel;
    if (tmp2) {
      let result = channel.type !== first.DM && channel.type !== tmp3.GROUP_DM;
      if (result) {
        const obj = { channelId: channel.id };
        result = onSubmit.canWithPartialContext(closure_15.MANAGE_MESSAGES, obj);
      }
      tmp2 = result;
    }
    return tmp2;
  }, []);
  let obj3 = require("IarSettingsUpsellsConfigRegistry");
  const iarReportSettingsUpsells = obj3.useIarReportSettingsUpsells(reportSubType);
  const elements4 = node.elements;
  const ignore_users = "ignore_users";
  let tmp29 = null != elements4.find((type) => type.type === skip_str);
  if (tmp29) {
    let tmp30 = "message" === reportType.name;
    if (!tmp30) {
      tmp30 = "first_dm" === reportType.name;
    }
    if (!tmp30) {
      tmp30 = "user" === reportType.name;
    }
    if (!tmp30) {
      tmp30 = "report_to_mod_message" === reportType.name;
    }
    tmp29 = tmp30;
  }
  const tmp2Result = tmp2(tmp3[28]);
  let userIsTeen = tmp2Result.useUserIsTeen();
  const tmp2Result2 = tmp2(tmp3[29]);
  const activeLinkUsers = tmp2Result2.useActiveLinkUsers();
  if (userIsTeen) {
    userIsTeen = activeLinkUsers.length > 0;
  }
  if (userIsTeen) {
    const elements5 = node.elements;
    const share_with_parents = "share_with_parents";
    userIsTeen = null != elements5.find((type) => type.type === skip_str);
  }
  const rect = { style: tmp.container, bottom: true, top: true, children: items10 };
  const obj4 = { style: tmp.scrollView, children: items8 };
  const SafeAreaPaddingView = tmp2(tmp3[30]).SafeAreaPaddingView;
  const obj5 = { element: elements6.find((type) => type.type === skip_str) };
  elements6 = node.elements;
  const success_str = "success";
  const tmp36 = navigation(tmp3[31]);
  items8 = [first1(tmp36, obj5), first1(callback, { node, headerRef: ref }), first1(callback1, { node }), , , , , , , , , , , , , , , , , , ];
  let tmp34Result = null;
  const tmp33 = history;
  if (null != found1) {
    const obj6 = { element: found1 };
    tmp34Result = tmp34(tmp35(tmp3[32]), obj6);
  }
  items8[3] = tmp34Result;
  let tmp34Result18 = null != found2 && "voice_call" !== reportType.name;
  if (tmp34Result18) {
    const obj7 = { element: found2 };
    tmp34Result18 = tmp34(tmp35(tmp3[33]), obj7);
  }
  items8[4] = tmp34Result18;
  const elements7 = node.elements;
  const message_preview = "message_preview";
  let tmp34Result19 = null;
  if (null != elements7.find((type) => type.type === skip_str)) {
    if ("message" !== reportType.name) {
      if ("first_dm" !== reportType.name) {
        tmp34Result19 = null;
      }
    }
    const obj8 = { message: reportType.record };
    tmp34Result19 = tmp34(tmp35(tmp3[34]), obj8);
  }
  items8[5] = tmp34Result19;
  const elements8 = node.elements;
  const user_preview = "user_preview";
  let tmp34Result20 = null;
  if (null != elements8.find((type) => type.type === skip_str)) {
    tmp34Result20 = null;
    if ("user" === reportType.name) {
      const obj9 = { user: reportType.record };
      tmp34Result20 = tmp34(tmp35(tmp3[35]), obj9);
    }
  }
  items8[6] = tmp34Result20;
  const elements9 = node.elements;
  const widget_preview = "widget_preview";
  let tmp34Result21 = null;
  if (null != elements9.find((type) => type.type === skip_str)) {
    tmp34Result21 = null;
    if ("widget" === reportType.name) {
      const obj10 = { widget: null, userId: null };
      ({ widget: obj13.widget, user_id: obj13.userId } = reportType);
      tmp34Result21 = tmp34(tmp35(tmp3[36]), obj10);
    }
  }
  items8[7] = tmp34Result21;
  const elements10 = node.elements;
  let channel_preview = "channel_preview";
  let tmp34Result22 = null;
  if (null != elements10.find((type) => type.type === skip_str)) {
    tmp34Result22 = null;
    if ("voice_call" === reportType.name) {
      const obj11 = { channel: reportType.record };
      tmp34Result22 = tmp34(tmp35(tmp3[37]), obj11);
    }
  }
  items8[8] = tmp34Result22;
  const elements11 = node.elements;
  channel_preview = "channel_preview";
  let tmp34Result23 = null;
  if (null != elements11.find((type) => type.type === skip_str)) {
    tmp34Result23 = null;
    if ("stage_channel" === reportType.name) {
      const obj12 = { stageInstance: reportType.record };
      tmp34Result23 = tmp34(tmp35(tmp3[37]), obj12);
    }
  }
  items8[9] = tmp34Result23;
  const elements12 = node.elements;
  const guild_preview = "guild_preview";
  let tmp34Result24 = null;
  if (null != elements12.find((type) => type.type === skip_str)) {
    tmp34Result24 = null;
    if ("guild" === reportType.name) {
      const obj14 = { guild: reportType.record };
      tmp34Result24 = tmp34(tmp35(tmp3[38]), obj14);
    }
  }
  items8[10] = tmp34Result24;
  const elements13 = node.elements;
  const guild_scheduled_event_preview = "guild_scheduled_event_preview";
  let tmp34Result25 = null;
  if (null != elements13.find((type) => type.type === skip_str)) {
    tmp34Result25 = null;
    if ("guild_scheduled_event" === reportType.name) {
      const obj15 = { event: reportType.record };
      tmp34Result25 = tmp34(tmp35(tmp3[39]), obj15);
    }
  }
  items8[11] = tmp34Result25;
  const elements14 = node.elements;
  const guild_discovery_preview = "guild_discovery_preview";
  let tmp34Result26 = null;
  if (null != elements14.find((type) => type.type === skip_str)) {
    tmp34Result26 = null;
    if ("guild_discovery" === reportType.name) {
      const obj16 = { guild: reportType.record };
      tmp34Result26 = tmp34(tmp35(tmp3[40]), obj16);
    }
  }
  items8[12] = tmp34Result26;
  const elements15 = node.elements;
  let info_rows = "info_rows";
  let tmp34Result27 = null;
  if (null != elements15.find((type) => type.type === skip_str)) {
    const obj17 = { element: elements16.find((type) => type.type === skip_str) };
    elements16 = node.elements;
    info_rows = "info_rows";
    const tmp35Result = navigation(tmp3[41]);
    tmp34Result27 = tmp34(tmp35Result, obj17);
  }
  items8[13] = tmp34Result27;
  const obj18 = { element: elements17.find((type) => type.type === skip_str), menuName: reportType.name, history };
  elements17 = node.elements;
  const breadcrumbs = "breadcrumbs";
  const tmp35Result9 = navigation(tmp3[42]);
  items8[14] = first1(tmp35Result9, obj18);
  let tmp34Result28 = "voice_call" === reportType.name;
  if (tmp34Result28) {
    const obj19 = { channel: reportType.record, reportId, leaveCall: null != elements18.find((type) => type.type === skip_str), leaveGuild: null != elements19.find((type) => type.type === skip_str) };
    elements18 = node.elements;
    const leave_voice_call = "leave_voice_call";
    elements19 = node.elements;
    let leave_guild = "leave_guild";
    const tmp35Result10 = navigation(tmp3[43]);
    tmp34Result28 = tmp34(tmp35Result10, obj19);
  }
  items8[15] = tmp34Result28;
  let elements = node.elements;
  let tmp32Result = elements.some((type) => onNavigate.includes(type.type)) && "voice_call" !== reportType.name;
  if (tmp32Result) {
    let tmp34Result29 = tmp29;
    const tmp35Result11 = navigation(tmp3[44]);
    if (tmp29) {
      let author;
      const tmp35Result12 = navigation(tmp3[45]);
      if ("user" === reportType.name) {
        author = reportType.record;
      } else {
        author = reportType.record.author;
      }
      const obj20 = { user: author, channelId: memo, reportId };
      tmp34Result29 = tmp34(tmp35Result12, obj20);
    }
    const items9 = [tmp34Result29, , , , , ];
    if (userIsTeen) {
      const obj21 = { parents: activeLinkUsers };
      userIsTeen = tmp34(tmp35(tmp3[46]), obj21);
    }
    items9[1] = userIsTeen;
    const elements20 = node.elements;
    const block_users = "block_users";
    let tmp34Result30 = null != elements20.find((type) => type.type === skip_str);
    if (tmp34Result30) {
      tmp34Result30 = "message" === reportType.name || "first_dm" === reportType.name || "user" === reportType.name || "report_to_mod_message" === reportType.name;
      const tmp57 = "message" === reportType.name || "first_dm" === reportType.name || "user" === reportType.name || "report_to_mod_message" === reportType.name;
    }
    if (tmp34Result30) {
      let author2;
      const tmp35Result13 = navigation(tmp3[47]);
      if ("user" === reportType.name) {
        author2 = reportType.record;
      } else {
        author2 = reportType.record.author;
      }
      const obj22 = { user: author2, channelId: memo, reportId };
      tmp34Result30 = tmp34(tmp35Result13, obj22);
    }
    items9[2] = tmp34Result30;
    let tmp34Result31 = !tmp29;
    if (tmp34Result31) {
      const elements21 = node.elements;
      const mute_users = "mute_users";
      tmp34Result31 = null != elements21.find((type) => type.type === skip_str);
    }
    if (tmp34Result31) {
      tmp34Result31 = "message" === reportType.name || "first_dm" === reportType.name || "user" === reportType.name || "report_to_mod_message" === reportType.name;
      const tmp60 = "message" === reportType.name || "first_dm" === reportType.name || "user" === reportType.name || "report_to_mod_message" === reportType.name;
    }
    if (tmp34Result31) {
      let author3;
      const tmp35Result14 = navigation(tmp3[48]);
      if ("user" === reportType.name) {
        author3 = reportType.record;
      } else {
        author3 = reportType.record.author;
      }
      const obj23 = { user: author3, channelId: memo, reportId };
      tmp34Result31 = tmp34(tmp35Result14, obj23);
    }
    items9[3] = tmp34Result31;
    const elements22 = node.elements;
    const delete_message = "delete_message";
    let callback2Result = null != elements22.find((type) => type.type === skip_str);
    if (callback2Result) {
      callback2Result = "message" === reportType.name || "report_to_mod_message" === reportType.name;
      const tmp63 = "message" === reportType.name || "report_to_mod_message" === reportType.name;
    }
    if (callback2Result) {
      callback2Result = callback2(reportType.record);
    }
    if (callback2Result) {
      const obj24 = { message: reportType.record, reportId };
      callback2Result = tmp34(tmp35(tmp3[49]), obj24);
    }
    items9[4] = callback2Result;
    const elements23 = node.elements;
    leave_guild = "leave_guild";
    let tmp34Result32 = null != elements23.find((type) => type.type === skip_str) && "guild" === reportType.name;
    if (tmp34Result32) {
      const obj25 = { guild: reportType.record, reportId, addCallback: addOnCloseCallback };
      tmp34Result32 = tmp34(tmp35(tmp3[50]), obj25);
    }
    const obj26 = { children: items9 };
    items9[5] = tmp34Result32;
    tmp32Result = tmp32(tmp35Result11, obj26);
  }
  items8[16] = tmp32Result;
  const elements24 = node.elements;
  const settings_upsells = "settings_upsells";
  let tmp34Result33 = null != elements24.find((type) => type.type === skip_str);
  if (tmp34Result33) {
    tmp34Result33 = "message" === reportType.name || "report_to_mod_message" === reportType.name;
    const tmp66 = "message" === reportType.name || "report_to_mod_message" === reportType.name;
  }
  if (tmp34Result33) {
    tmp34Result33 = null != iarReportSettingsUpsells;
  }
  if (tmp34Result33) {
    const obj27 = { settingsUpsells: iarReportSettingsUpsells, channelId: reportType.record.channel_id, reportId, reportType, reportSubType };
    tmp34Result33 = tmp34(tmp35(tmp3[51]), obj27);
  }
  items8[17] = tmp34Result33;
  const obj28 = {
    element: found,
    state: first1,
    onPress(arg0, arg1) {
      const obj = {};
      const merged = Object.assign(first1);
      const tmp = arg0;
      if (arg0 in first1) {
        delete obj[tmp];
      } else {
        obj[arg0] = arg1;
      }
      closure_17(obj);
    }
  };
  items8[18] = first1(navigation(tmp3[52]), obj28);
  items8[19] = first1(ChildrenView, { node, onSelectChild: callback1, nodeMap });
  const elements25 = node.elements;
  let external_link = "external_link";
  let tmp34Result34 = null;
  if (null != elements25.find((type) => type.type === skip_str)) {
    const obj29 = { elements: elements26.filter((type) => type.type === external_link) };
    elements26 = node.elements;
    external_link = "external_link";
    const tmp35Result15 = navigation(tmp3[53]);
    tmp34Result34 = tmp34(tmp35Result15, obj29);
  }
  items8[20] = tmp34Result34;
  items10 = [closure_17(tmp33, obj4), ];
  const obj30 = {
    isModeratorReport: hasItem,
    disabled: tmp14,
    button: node.button,
    description: body,
    hasError: first2,
    onPress(type) {
      type = type.type;
      if ("done" !== type) {
        if ("cancel" !== type) {
          if ("next" === type) {
            const items = ["", type.target];
            callback1(items);
          } else if ("submit" === type) {
            closure_13(true);
            const items1 = [""];
            items1[1] = items1.successNodeId;
            const promise = onSubmit(callback(items1));
            const nextPromise = promise.then(() => {
              closure_18(false);
              callback1(items1);
            });
            const catchPromise = nextPromise.catch(() => {
              closure_1_18(true);
            });
            catchPromise.finally(() => {
              closure_1_13(false);
            });
          }
        }
      }
      callback1(["", -1]);
    }
  };
  const tmp35Result16 = navigation(tmp3[54]);
  if (!tmp14) {
    let should_submit_data;
    if (found != null) {
      should_submit_data = found.should_submit_data;
    }
    let tmp71 = true === should_submit_data;
    if (tmp71) {
      const _Object = Object;
      tmp71 = 0 === Object.keys(first1).length;
    }
  }
  body = undefined;
  if ("voice_call" === reportType.name) {
    let is_localized;
    if (found2 != null) {
      is_localized = found2.data.is_localized;
    }
    if (is_localized) {
      body = found2.data.body;
    }
  }
  items10[1] = first1(tmp35Result16, obj30);
  return closure_17(SafeAreaPaddingView, rect);
};
