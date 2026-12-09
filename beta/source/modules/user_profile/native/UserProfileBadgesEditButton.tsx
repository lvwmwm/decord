// Module ID: 16561
// Function ID: 16562
// Name: UserProfileBadgesEditButton
// Dependencies: [32, 19, 17, 10372, 5034, 21, 5188, 575, 7612, 9646, 5021, 16562, 13952, 13953, 16566, 16487, 1113, 5710, 13937, 5906, 13956, 2]
// Exports: default

// Module 16561 (UserProfileBadgesEditButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5034 */;
import FastImageDefault from "FastImage" /* 5906 */;
import BadgeUtils from "BadgeUtils" /* 13937 */;
import BadgeCatalogIconDefault from "BadgeCatalogIcon" /* 13956 */;
import openCustomizeBadgesSheet from "openCustomizeBadgesSheet" /* 16562 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10372 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let c9;
let metroImportAll;
let obj2;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let obj = { content: obj2, badge: { width: 32, height: 32 }, overflowCount: { marginLeft: 2 } };
obj2 = { flexGrow: 1, flexShrink: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let closure_10 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileBadgesEditButton.tsx");

export default function UserProfileBadgesEditButton(arg0) {
  let Text2;
  let autoOpen;
  let badges;
  let catalogBadges;
  let closure_1;
  let closure_3;
  let closure_4;
  let closure_9;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items4;
  let obj3;
  let obj4;
  let obj5;
  let obj6;
  let obj8;
  let obj9;
  let ownsAnyBadge;
  let tmp26;
  let tmp27;
  let tmp30;
  let tmp31;
  ({ badges, catalogBadges, ownsAnyBadge, autoOpen } = arg0);
  if (autoOpen === undefined) {
    autoOpen = false;
  }
  let analyticsLocations;
  _slicedToArray = undefined;
  react = undefined;
  let onPress;
  let field;
  let closure_7;
  let ref;
  let legacyIconUrlByBadgeId;
  let tmp = closure_10();
  importDefault = tmp;
  let tmp2 = importDefault;
  analyticsLocations = require("useAnalyticsLocations")().analyticsLocations;
  let length;
  if (catalogBadges != null) {
    length = catalogBadges.length;
  }
  if (length == null) {
    length = badges.length;
  }
  let tmp6 = autoOpen(tmp3[9]);
  if (length <= 0) {
    let items;
    if (!ownsAnyBadge) {
      items = [];
    }
    const tmp9 = _slicedToArray(tmp7(items, { bypassAutoDismiss: true }), 2);
    _slicedToArray = tmp10;
    const tmp11 = tmp9[0] === autoOpen(analyticsLocations[10]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE;
    react = tmp11;
    const items1 = [analyticsLocations, tmp11, tmp10];
    onPress = react.useCallback(() => {
      const obj = openCustomizeBadgesSheet;
      const obj2 = { analyticsLocations };
      const result = obj.openCustomizeBadgesSheet(obj2);
      const tmp2 = closure_4;
      if (tmp2) {
        closure_3(ContentDismissActionType.TAKE_ACTION);
      }
    }, items1);
    const callback1 = react.useCallback(() => {
      const obj = autoOpen(analyticsLocations[12]);
      const result = obj.trackOwnBadgeDirectoryOpened("profile_settings");
      const obj2 = autoOpen(analyticsLocations[13]);
      const result1 = obj2.openBadgeDirectoryScreen();
    }, []);
    field = field.useField("pendingCustomizeBadgesSheet");
    const tmp17 = tmp2(analyticsLocations[14])();
    closure_7 = tmp17;
    const items2 = [field, tmp17, onPress];
    const effect = react.useEffect(() => {
      let closure_0;
      const tmp = field;
      if (tmp) {
        const tmp2 = closure_7;
        if (tmp2) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => {
            field.setState({ pendingCustomizeBadgesSheet: false });
            onPress();
          }, 300);
          return () => clearTimeout(closure_0);
        }
      }
    }, items2);
    ref = react.useRef(false);
    const items3 = [autoOpen, onPress];
    const effect1 = react.useEffect(() => {
      const tmp = autoOpen && !ref.current;
      if (tmp) {
        ref.current = true;
        callback();
      }
    }, items3);
    if (0 === length) {
      let obj2 = { label: intl3.string(tmp5(tmp3[16]).t.l6w3Vj), labelTrailing: ref(tmp5(tmp3[15]).UserProfileEditFormLabelBadges, obj3), content: ref(onPress, obj4), accessibilityValue: obj6, disabled: !ownsAnyBadge && !tmp31, onPress };
      tmp31 = !ownsAnyBadge;
      const UserProfileEditFormButton2 = tmp5(tmp3[15]).UserProfileEditFormButton;
      intl3 = tmp5(tmp3[16]).intl;
      obj3 = { showNewBadge: tmp11 };
      obj4 = { style: tmp.content, "aria-hidden": true, children: ref(Text2, obj5) };
      obj5 = { variant: "body-sm/medium", color: "text-muted", children: intl4.string(autoOpen(analyticsLocations[16]).t.xfuQvv) };
      Text2 = tmp5(tmp3[17]).Text;
      intl4 = tmp5(tmp3[16]).intl;
      obj6 = { text: intl5.string(autoOpen(analyticsLocations[16]).t.xfuQvv) };
      intl5 = tmp5(tmp3[16]).intl;
      const tmp32 = ref;
      if (!ownsAnyBadge) {
        onPress = callback1;
      }
      return tmp32(UserProfileEditFormButton2, obj2);
    } else {
      let mapped1;
      const tmp5Result = autoOpen(analyticsLocations[18]);
      legacyIconUrlByBadgeId = tmp5Result.getLegacyIconUrlByBadgeId(badges);
      const substr = badges.slice(0, tmp5(tmp3[18]).MAX_DISPLAYED_PROFILE_BADGES);
      let substr1;
      if (catalogBadges != null) {
        substr1 = catalogBadges.slice(0, tmp5(tmp3[18]).MAX_DISPLAYED_PROFILE_BADGES);
      }
      if (substr1 == null) {
        substr1 = null;
      }
      const _Math = Math;
      const diff = length - Math.min(length, tmp5(tmp3[18]).MAX_DISPLAYED_PROFILE_BADGES);
      let mapped;
      if (substr1 != null) {
        mapped = substr1.map((name) => name.name);
      }
      if (mapped == null) {
        mapped = substr.map((description) => description.description);
      }
      const intl = tmp5(tmp3[16]).intl;
      const formatToPlainString = intl.formatToPlainString;
      let obj = { badge_names: mapped.join(", "), overflow_count: diff };
      const AdyOTw = tmp5(tmp3[16]).t.AdyOTw;
      const obj7 = { label: intl2.string(autoOpen(analyticsLocations[16]).t.l6w3Vj), labelTrailing: ref(autoOpen(analyticsLocations[15]).UserProfileEditFormLabelBadges, obj8), content: tmp26(tmp27, obj9), accessibilityValue: tmp30, onPress };
      const formatToPlainStringResult = formatToPlainString(AdyOTw, obj);
      const UserProfileEditFormButton = tmp5(tmp3[15]).UserProfileEditFormButton;
      intl2 = tmp5(tmp3[16]).intl;
      obj8 = { showNewBadge: tmp11 };
      obj9 = { style: tmp.content, "aria-hidden": true, children: items4 };
      tmp26 = legacyIconUrlByBadgeId;
      tmp27 = onPress;
      if (null != substr1) {
        mapped1 = substr1.map((badge_id) => {
          let obj3;
          let tmp6;
          const value = closure_9.get(badge_id.badge_id);
          if (null != value) {
            const obj2 = { style: closure_1.badge, source: obj3 };
            obj3 = { uri: value };
            tmp6 = metroImportAll(FastImageDefault, obj2, badge_id.badge_id);
          } else {
            const obj = { badge: badge_id, size: 32, style: closure_1.badge };
            tmp6 = metroImportAll(BadgeCatalogIconDefault, obj, badge_id.badge_id);
          }
          return tmp6;
        });
      } else {
        mapped1 = substr.map((id) => {
          let obj2;
          let obj3;
          const obj = { style: closure_1.badge, source: obj2 };
          obj2 = { uri: obj3.getProfileBadgeIconUrl(id) };
          const tmp = FastImageDefault;
          obj3 = BadgeUtils;
          return metroImportAll(tmp, obj, id.id);
        });
      }
      items4 = [mapped1, ];
      let tmp25Result = diff > 0;
      if (tmp25Result) {
        const _HermesInternal = HermesInternal;
        const obj10 = { variant: "body-md/normal", color: "mobile-text-heading-primary", style: tmp.overflowCount, children: "+" + diff };
        const Text = tmp5(tmp3[17]).Text;
        tmp25Result = tmp25(Text, obj10);
      }
      items4[1] = tmp25Result;
      tmp30 = undefined;
      if (mapped.length > 0) {
        tmp30 = { text: formatToPlainStringResult };
        const obj11 = { text: formatToPlainStringResult };
      }
      return ref(UserProfileEditFormButton, obj7);
    }
  }
  const items5 = [tmp5(tmp3[10]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE];
  items = items5;
};
