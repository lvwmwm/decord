// Module ID: 15413
// Function ID: 15414
// Name: UserProfileWidgetEditOptionsActionSheet
// Dependencies: [19, 502, 8981, 8030, 21, 11032, 9096, 5407, 1114, 8029, 13620, 11910, 6141, 5226, 8031, 5918, 7868, 6115, 5834, 15412, 15414, 2128, 15443, 14072, 7876, 7817, 7113, 7022, 2]
// Exports: default

// Module 15413 (UserProfileWidgetEditOptionsActionSheet)
import Fragment from "Fragment" /* 21 */;
import UserProfileWidgetConstants from "UserProfileWidgetConstants" /* 8030 */;
import Constants from "Constants" /* 8981 */;
import react_mod from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let react = react_mod;
let closure_5 = Constants.TrackUserProfileEditActions;
const widgetShowsGameDetails = UserProfileWidgetConstants.widgetShowsGameDetails;
const jsx = Fragment.jsx;
const constants = { REORDER_GAMES: "reorder-games", COPY_APP_ID: "copy-app-id", REMOVE: "remove-widget" };
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetEditOptionsActionSheet.tsx");

export default function UserProfileWidgetEditOptionsActionSheet(widget) {
  let closure_3;
  let intl;
  let intl2;
  let intl3;
  let tmpResult4;
  widget = widget.widget;
  const returnFocusRef = widget.returnFocusRef;
  let widgetTitle;
  react = undefined;
  let tmp2 = widgetTitle;
  let obj = widget(widgetTitle[5]);
  widgetTitle = obj.getWidgetTitle(widget);
  let obj2 = react;
  react = react.useRef(true);
  const DeveloperMode = widget(widgetTitle[13]).DeveloperMode;
  let applicationId = null;
  if (DeveloperMode.useSetting()) {
    applicationId = null;
    if (widget instanceof widget(tmp2[14]).ApplicationWidget) {
      applicationId = widget.applicationId;
    }
  }
  const items = [returnFocusRef];
  const effect = obj2.useEffect(() => {
    let ref;
    let ref2;
    return () => {
      if (ref2.current) {
        const obj2 = { ref, delay: 100 };
        const obj = widget(widgetTitle[15]);
        const result = obj.setAccessibilityFocus(obj2);
      }
    };
  }, items);
  const tmp6 = null != applicationId;
  const tmpResult = widget(tmp2[9]);
  let isGameWidgetResult = tmpResult.isGameWidget(widget);
  if (isGameWidgetResult) {
    const tmpResult3 = widget(tmp2[5]);
    isGameWidgetResult = tmpResult3.widgetMaxGames(widget.type) > 1;
  }
  const items1 = [];
  if (isGameWidgetResult) {
    let obj3 = { key: constants.REORDER_GAMES, label: intl.string(tmp(tmp2[8]).t["0dOFq+"]), IconComponent: tmp(tmp2[10]).ArrowsUpDownIcon, variant: "default", disabled: tmpResult4.getUniqueWidgetGames(widget).length < 2 };
    const push = items1.push;
    intl = tmp(tmp2[8]).intl;
    tmpResult4 = widget(tmp2[5]);
    push(obj3);
  }
  if (tmp6) {
    let obj4 = { key: constants.COPY_APP_ID, label: intl2.string(tmp(tmp2[8]).t["+NP/b2"]), IconComponent: tmp(tmp2[11]).IdIcon, variant: "default" };
    const push2 = items1.push;
    intl2 = tmp(tmp2[8]).intl;
    push2(obj4);
  }
  let obj5 = { key: constants.REMOVE, label: intl3.string(tmp(tmp2[8]).t.Mm07Yc), IconComponent: tmp(tmp2[12]).TrashIcon, variant: "danger" };
  const push3 = items1.push;
  intl3 = tmp(tmp2[8]).intl;
  push3(obj5);
  const ActionSheet = tmp(tmp2[24]).ActionSheet;
  const intl4 = tmp(tmp2[8]).intl;
  let obj7 = {
    hasIcons: true,
    children: items1.map((label) => {
      let constants2;
      let id;
      const TableRow = widget(widgetTitle[27]).TableRow;
      let obj2 = { IconComponent: label.IconComponent, variant: label.variant };
      return <TableRow key={arg0.key} label={arg0.label} variant={arg0.variant} disabled={arg0.disabled} icon={null} onPress={function onPress() {
        let profileEditAnalyticsOptions;
        let ref;
        let tmp2;
        if (constants2.REORDER_GAMES === label.key) {
          let obj = label(closure_1_2[9]);
          if (obj.isGameWidget(widget)) {
            closure_3.current = false;
            let obj2 = closure_1_1(tmp5[18]);
            obj2.hideActionSheet(label(closure_1_2[19]).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
            const tmp11 = closure_1_6(widget.type);
            const openLazy = closure_1_1(closure_1_2[18]).openLazy;
            closure_1_1(closure_1_2[18]);
            const tmp4Result = label(closure_1_2[21]);
            if (tmp11) {
              const obj3 = { widgetType: widget.type, returnFocusRef };
              openLazy(tmp4Result(closure_1_2[20], closure_1_2.paths), "UserProfileWidgetGameDetailsReorderActionSheet", obj3);
            } else {
              const obj4 = { widgetType: widget.type, returnFocusRef };
              openLazy(tmp4Result(closure_1_2[22], closure_1_2.paths), "UserProfileWidgetGameCoverGridReorderActionSheet", obj4);
            }
          }
        } else if (constants2.COPY_APP_ID === label.key) {
          if (null != applicationId) {
            const obj8 = label(closure_1_2[16]);
            obj8.copy(tmp2, label(closure_1_2[17]).presentIdCopied);
            const obj9 = closure_1_1(closure_1_2[18]);
            obj9.hideActionSheet(label(closure_1_2[19]).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
          }
        } else if (constants2.REMOVE === label.key) {
          closure_3.current = false;
          const obj5 = closure_1_1(closure_1_2[18]);
          obj5.hideActionSheet(label(closure_1_2[19]).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
          const obj7 = {
            widgetName: widgetTitle,
            onConfirm() {
                const obj = profileEditAnalyticsOptions(widgetTitle[5]);
                const result = obj.removeWidgetFromPending(profileEditAnalyticsOptions);
                const trackUserProfileEditAction = profileEditAnalyticsOptions(widgetTitle[6]).trackUserProfileEditAction;
                const tmp2 = profileEditAnalyticsOptions(widgetTitle[6]);
                const obj2 = { userId: id.getId(), action: constants.WIDGET_REMOVED };
                const merged = Object.assign(profileEditAnalyticsOptions.getProfileEditAnalyticsOptions());
                const result1 = trackUserProfileEditAction(obj2);
                const AccessibilityAnnouncer = profileEditAnalyticsOptions(widgetTitle[7]).AccessibilityAnnouncer;
                const announce = AccessibilityAnnouncer.announce;
                const intl = profileEditAnalyticsOptions(widgetTitle[8]).intl;
                announce(intl.string(profileEditAnalyticsOptions(widgetTitle[8]).t.zzsK7h));
              },
            onDismissWithoutRemoving() {
                const obj = profileEditAnalyticsOptions(widgetTitle[15]);
                const obj2 = { ref, delay: 100 };
                return obj.setAccessibilityFocus(obj2);
              }
          };
          const obj6 = label(closure_1_2[23]);
          obj6.confirmRemoveWidget(obj7);
        }
      }} />;
    })
  };
  const TableRowGroup = tmp(tmp2[26]).TableRowGroup;
  return <ActionSheet header={null} dismissAccessibilityLabel={intl4.formatToPlainString(widget(tmp2[8]).t.X5Fk6g, { widgetName: widgetTitle })}>{null}</ActionSheet>;
};
