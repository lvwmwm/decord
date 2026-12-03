// Module ID: 16370
// Function ID: 16371
// Name: UserProfileBadgesEditButton
// Dependencies: [32, 19, 17, 10216, 5000, 21, 5154, 575, 13727, 7569, 9608, 4987, 16371, 13777, 13778, 16375, 16296, 1112, 5672, 13762, 5866, 13781, 2]
// Exports: default

// Module 16370 (UserProfileBadgesEditButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5000 */;
import FastImageDefault from "FastImage" /* 5866 */;
import BadgeUtils from "BadgeUtils" /* 13762 */;
import BadgeCatalogIconDefault from "BadgeCatalogIcon" /* 13781 */;
import openCustomizeBadgesSheet from "openCustomizeBadgesSheet" /* 16371 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10216 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let c9;
let metroImportAll;
let obj2;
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
  let closure_4;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items;
  let items5;
  let obj10;
  let obj3;
  let obj4;
  let obj5;
  let obj6;
  let obj9;
  let ownsAnyBadge;
  let tmp23;
  let tmp24;
  let tmp27;
  let tmp28;
  ({ badges, catalogBadges, ownsAnyBadge, autoOpen } = arg0);
  if (autoOpen === undefined) {
    autoOpen = false;
  }
  let isBadgeManagementEnabled;
  react = undefined;
  let closure_5;
  let onPress;
  let field;
  let closure_8;
  let ref;
  let legacyIconUrlByBadgeId;
  let tmp = legacyIconUrlByBadgeId();
  importDefault = tmp;
  let tmp2 = autoOpen;
  const tmp3 = isBadgeManagementEnabled;
  let obj = autoOpen(isBadgeManagementEnabled[8]);
  isBadgeManagementEnabled = obj.useIsBadgeManagementEnabled({ location: "UserProfileBadgesEditButton" });
  const analyticsLocations = require("useAnalyticsLocations")().analyticsLocations;
  let length;
  const tmp5 = importDefault;
  if (catalogBadges != null) {
    length = catalogBadges.length;
  }
  if (length == null) {
    length = badges.length;
  }
  const useSelectedDismissibleContent = tmp2(tmp3[10]).useSelectedDismissibleContent;
  tmp2(tmp3[10]);
  if (!isBadgeManagementEnabled) {
    items = [];
  } else {
    const items1 = [tmp2(tmp3[11]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE];
    items = items1;
  }
  const tmp8 = analyticsLocations(useSelectedDismissibleContent(items, { bypassAutoDismiss: true }), 2);
  react = tmp9;
  const tmp10 = tmp8[0] === tmp2(tmp3[11]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE;
  closure_5 = tmp10;
  const items2 = [analyticsLocations, tmp10, tmp9];
  onPress = react.useCallback(() => {
    const obj = openCustomizeBadgesSheet;
    const obj2 = { analyticsLocations };
    const result = obj.openCustomizeBadgesSheet(obj2);
    const tmp2 = closure_5;
    if (tmp2) {
      closure_4(ContentDismissActionType.TAKE_ACTION);
    }
  }, items2);
  const callback1 = react.useCallback(() => {
    const obj = autoOpen(isBadgeManagementEnabled[13]);
    const result = obj.trackOwnBadgeDirectoryOpened("profile_settings");
    const obj2 = autoOpen(isBadgeManagementEnabled[14]);
    const result1 = obj2.openBadgeDirectoryScreen();
  }, []);
  field = onPress.useField("pendingCustomizeBadgesSheet");
  const tmp14 = tmp5(tmp3[15])();
  closure_8 = tmp14;
  const items3 = [field, tmp14, isBadgeManagementEnabled, onPress];
  const effect = react.useEffect(() => {
    let closure_0;
    const tmp = field;
    if (tmp) {
      let tmp2 = closure_8;
      if (tmp2) {
        const _setTimeout = setTimeout;
        const timeout = setTimeout(() => {
          callback.setState({ pendingCustomizeBadgesSheet: false });
          const tmp2 = isBadgeManagementEnabled;
          if (tmp2) {
            onPress();
          }
        }, 300);
        return () => clearTimeout(closure_0);
      }
    }
  }, items3);
  ref = react.useRef(false);
  const items4 = [autoOpen, isBadgeManagementEnabled, onPress];
  const effect1 = react.useEffect(() => {
    const tmp = autoOpen && isBadgeManagementEnabled && !ref.current;
    if (tmp) {
      ref.current = true;
      callback();
    }
  }, items4);
  if (isBadgeManagementEnabled) {
    if (0 === length) {
      let obj2 = { label: intl3.string(tmp2(tmp3[17]).t.l6w3Vj), labelTrailing: closure_8(tmp2(tmp3[16]).UserProfileEditFormLabelBadges, obj3), content: closure_8(closure_5, obj4), accessibilityValue: obj6, disabled: !ownsAnyBadge && !tmp28, onPress };
      tmp28 = !ownsAnyBadge;
      const UserProfileEditFormButton2 = tmp2(tmp3[16]).UserProfileEditFormButton;
      intl3 = tmp2(tmp3[17]).intl;
      obj3 = { showNewBadge: tmp10 };
      obj4 = { style: tmp.content, "aria-hidden": true, children: closure_8(Text2, obj5) };
      obj5 = { variant: "body-sm/medium", color: "text-muted", children: intl4.string(tmp2(tmp3[17]).t.xfuQvv) };
      Text2 = tmp2(tmp3[18]).Text;
      intl4 = tmp2(tmp3[17]).intl;
      obj6 = { text: intl5.string(tmp2(tmp3[17]).t.xfuQvv) };
      intl5 = tmp2(tmp3[17]).intl;
      const tmp29 = closure_8;
      if (!ownsAnyBadge) {
        onPress = callback1;
      }
      return tmp29(UserProfileEditFormButton2, obj2);
    } else {
      let mapped1;
      const tmp2Result2 = tmp2(tmp3[19]);
      legacyIconUrlByBadgeId = tmp2Result2.getLegacyIconUrlByBadgeId(badges);
      const substr = badges.slice(0, tmp2(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
      let substr1;
      if (catalogBadges != null) {
        substr1 = catalogBadges.slice(0, tmp2(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
      }
      if (substr1 == null) {
        substr1 = null;
      }
      const _Math = Math;
      const diff = length - Math.min(length, tmp2(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
      let mapped;
      if (substr1 != null) {
        mapped = substr1.map((name) => name.name);
      }
      if (mapped == null) {
        mapped = substr.map((description) => description.description);
      }
      const intl = tmp2(tmp3[17]).intl;
      const formatToPlainString = intl.formatToPlainString;
      const obj7 = { badge_names: mapped.join(", "), overflow_count: diff };
      const AdyOTw = tmp2(tmp3[17]).t.AdyOTw;
      const obj8 = { label: intl2.string(tmp2(tmp3[17]).t.l6w3Vj), labelTrailing: closure_8(tmp2(tmp3[16]).UserProfileEditFormLabelBadges, obj9), content: tmp23(tmp24, obj10), accessibilityValue: tmp27, onPress };
      const formatToPlainStringResult = formatToPlainString(AdyOTw, obj7);
      const UserProfileEditFormButton = tmp2(tmp3[16]).UserProfileEditFormButton;
      intl2 = tmp2(tmp3[17]).intl;
      obj10 = { style: tmp.content, "aria-hidden": true, children: items5 };
      obj9 = { showNewBadge: tmp10 };
      tmp23 = ref;
      tmp24 = closure_5;
      if (null != substr1) {
        mapped1 = substr1.map((badge_id) => {
          let obj3;
          let tmp6;
          const value = closure_10.get(badge_id.badge_id);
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
      items5 = [mapped1, ];
      let tmp22Result = diff > 0;
      if (tmp22Result) {
        const _HermesInternal = HermesInternal;
        const obj11 = { variant: "body-md/normal", color: "mobile-text-heading-primary", style: tmp.overflowCount, children: "+" + diff };
        const Text = tmp2(tmp3[18]).Text;
        tmp22Result = tmp22(Text, obj11);
      }
      items5[1] = tmp22Result;
      tmp27 = undefined;
      if (mapped.length > 0) {
        tmp27 = { text: formatToPlainStringResult };
        const obj12 = { text: formatToPlainStringResult };
      }
      return closure_8(UserProfileEditFormButton, obj8);
    }
  } else {
    return null;
  }
};
