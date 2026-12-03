// Module ID: 11558
// Function ID: 11559
// Name: PinotMemberNoticeBar
// Dependencies: [19, 17, 1071, 21, 5154, 575, 11559, 11548, 5858, 2191, 5672, 1112, 3644, 6768, 6843, 2]
// Exports: PinotMemberNoticeBar

// Module 11558 (PinotMemberNoticeBar)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2191 */;
import Text_Text from "Text/Text" /* 5672 */;
import LinkingDefault from "Linking" /* 5858 */;
import PinotAnalytics from "PinotAnalytics" /* 11548 */;
import PinotMemberNoticeCaret from "PinotMemberNoticeCaret" /* 11559 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
const View = react_native.View;
const HelpdeskArticles = Constants.HelpdeskArticles;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const hitSlop = { top: 8, bottom: 8, left: 8, right: 8 };
let createStyles = createStyles_mod;
let obj = { underlay: obj2, bar: obj3, text: { flex: 1 }, link: { textDecorationLine: "underline" } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, borderBottomWidth: PinotMemberNoticeCaret.PINOT_MEMBER_NOTICE_BORDER_WIDTH, borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO };
let closure_9 = createStyles(obj);
let result = size.fileFinishedImporting("modules/pinot/native/PinotMemberNoticeBar.tsx");

export function PinotMemberNoticeBar(channel) {
  let intl;
  let intl2;
  let items1;
  let link;
  let obj2;
  let obj4;
  channel = channel.channel;
  const onDismiss = channel.onDismiss;
  function handleLearnMore() {
    const obj = PinotAnalytics;
    const obj2 = { noticeType: "member_channel", channel };
    const result = obj.trackPinotNoticeAction(obj2, "learn_more");
    const openURL = LinkingDefault.openURL;
    LinkingDefault;
    const obj3 = HelpdeskUtilsDefault;
    openURL(obj3.getArticleURL(HelpdeskArticles.DISCOVERABLE_CONTENT_ON_THE_WEB));
  }
  const tmp = closure_9();
  dependencyMap = tmp;
  const items = [channel.id];
  const effect = handleLearnMore.useEffect(() => {
    const obj = PinotAnalytics;
    const obj2 = { noticeType: "member_channel", channel };
    const result = obj.trackPinotNoticeViewed(obj2);
  }, items);
  let obj = { style: tmp.underlay, children: closure_7(View, obj2) };
  obj2 = { style: tmp.bar, children: items1 };
  let obj3 = { variant: "body-sm/normal", color: "text-default", style: tmp.text, children: intl.format(onDismiss(3644).Jry6Gr, obj4) };
  const Text = channel(5672).Text;
  intl = channel(1112).intl;
  obj4 = {
    learnMoreHook(children, arg1) {
      const obj = { variant: "body-sm/normal", color: "text-default", style: link.link, accessibilityRole: "link", onPress: handleLearnMore, children };
      return metroRequire(Text_Text.Text, obj, arg1);
    }
  };
  items1 = [closure_6(Text, obj3), ];
  const obj5 = {
    accessibilityRole: "button",
    accessibilityLabel: intl2.string(channel(1112).t.WAI6xu),
    hitSlop,
    onPress: function handleDismiss() {
      const obj = PinotAnalytics;
      const obj2 = { noticeType: "member_channel", channel };
      const result = obj.trackPinotNoticeAction(obj2, "dismiss");
      onDismiss();
    },
    children: closure_6(channel(6843).XSmallIcon, { size: "sm", color: "icon-muted" })
  };
  const PressableOpacity = channel(6768).PressableOpacity;
  intl2 = channel(1112).intl;
  items1[1] = closure_6(PressableOpacity, obj5);
  return closure_6(View, obj);
}
