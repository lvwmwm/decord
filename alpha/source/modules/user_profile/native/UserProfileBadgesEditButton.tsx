// Module ID: 16541
// Function ID: 16542
// Name: UserProfileBadgesEditButton
// Dependencies: [32, 19, 17, 10393, 5050, 21, 5204, 575, 7627, 9668, 5036, 16542, 13982, 13983, 16546, 1113, 16539, 5725, 16540, 13967, 5921, 13986, 2]
// Exports: default

// Module 16541 (UserProfileBadgesEditButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5050 */;
import FastImageDefault from "FastImage" /* 5921 */;
import BadgeUtils from "BadgeUtils" /* 13967 */;
import BadgeCatalogIconDefault from "BadgeCatalogIcon" /* 13986 */;
import openCustomizeBadgesSheet from "openCustomizeBadgesSheet" /* 16542 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10393 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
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

export default function UserProfileBadgesEditButton(disabled) {
  let Text3;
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
  let intl6;
  let intl8;
  let items;
  let items4;
  let items5;
  let obj12;
  let obj13;
  let obj3;
  let obj5;
  let obj6;
  let obj7;
  let obj8;
  let ownsAnyBadge;
  let tmp24;
  let tmp25;
  let tmp27;
  let tmp31;
  let tmp37;
  ({ badges, catalogBadges, ownsAnyBadge, autoOpen } = disabled);
  if (autoOpen === undefined) {
    autoOpen = false;
  }
  let flag = disabled.disabled;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = disabled.isUserProfileEditingRefresh;
  if (flag2 === undefined) {
    flag2 = false;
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
  const useSelectedDismissibleContent = tmp6.useSelectedDismissibleContent;
  if (flag2) {
    items = [];
  } else {
    items = [tmp5(tmp3[10]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE];
  }
  const tmp7 = _slicedToArray(useSelectedDismissibleContent(items, { bypassAutoDismiss: true }), 2);
  _slicedToArray = tmp8;
  const tmp9 = tmp7[0] === autoOpen(analyticsLocations[10]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE;
  react = tmp9;
  const items1 = [analyticsLocations, tmp9, tmp8];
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
  const tmp13 = tmp2(analyticsLocations[14])();
  closure_7 = tmp13;
  const items2 = [field, tmp13, onPress];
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
    if (flag2) {
      const intl7 = tmp5(tmp3[15]).intl;
      const stringResult = intl7.string(autoOpen(analyticsLocations[15]).t.xfuQvv);
      let obj2 = { label: intl8.string(tmp5(tmp3[15]).t.l6w3Vj), onPress, accessibilityValueText: stringResult, disabled: flag, children: ref(tmp5(tmp3[17]).Text, obj3) };
      const tmp2Result = tmp2(analyticsLocations[16]);
      intl8 = tmp5(tmp3[15]).intl;
      if (!ownsAnyBadge) {
        onPress = callback1;
      }
      obj3 = { variant: "body-md/medium", color: "input-placeholder-text-default", lineClamp: 1, children: stringResult };
      return ref(tmp2Result, obj2);
    } else {
      const obj4 = { label: intl4.string(autoOpen(analyticsLocations[15]).t.l6w3Vj), labelTrailing: ref(autoOpen(analyticsLocations[18]).UserProfileEditFormLabelBadges, obj5), content: ref(onPress, obj6), accessibilityValue: obj8, disabled: !ownsAnyBadge && !tmp34, onPress: tmp37 };
      const UserProfileEditFormButton2 = tmp5(tmp3[18]).UserProfileEditFormButton;
      intl4 = tmp5(tmp3[15]).intl;
      obj5 = { showNewBadge: tmp9 };
      obj6 = { style: tmp.content, "aria-hidden": true, children: ref(Text3, obj7) };
      obj7 = { variant: "body-sm/medium", color: "text-muted", children: intl5.string(autoOpen(analyticsLocations[15]).t.xfuQvv) };
      Text3 = tmp5(tmp3[17]).Text;
      intl5 = tmp5(tmp3[15]).intl;
      obj8 = { text: intl6.string(autoOpen(analyticsLocations[15]).t.xfuQvv) };
      intl6 = tmp5(tmp3[15]).intl;
      tmp37 = onPress;
      const tmp35 = ref;
      if (!ownsAnyBadge) {
        tmp37 = callback1;
      }
      return tmp35(UserProfileEditFormButton2, obj4);
    }
  } else {
    let mapped1;
    let tmp23Result1;
    const tmp5Result = autoOpen(analyticsLocations[19]);
    legacyIconUrlByBadgeId = tmp5Result.getLegacyIconUrlByBadgeId(badges);
    const substr = badges.slice(0, tmp5(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
    let substr1;
    if (catalogBadges != null) {
      substr1 = catalogBadges.slice(0, tmp5(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
    }
    if (substr1 == null) {
      substr1 = null;
    }
    const _Math = Math;
    const diff = length - Math.min(length, tmp5(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
    let mapped;
    if (substr1 != null) {
      mapped = substr1.map((name) => name.name);
    }
    if (mapped == null) {
      mapped = substr.map((description) => description.description);
    }
    const intl = tmp5(tmp3[15]).intl;
    const formatToPlainString = intl.formatToPlainString;
    let obj = { badge_names: mapped.join(", "), overflow_count: diff };
    const AdyOTw = tmp5(tmp3[15]).t.AdyOTw;
    const formatToPlainStringResult = formatToPlainString(AdyOTw, obj);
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
    if (flag2) {
      const obj9 = { label: intl3.string(autoOpen(analyticsLocations[15]).t.l6w3Vj), onPress, accessibilityValueText: tmp31, disabled: flag, children: items4 };
      const tmp2Result2 = tmp2(analyticsLocations[16]);
      intl3 = tmp5(tmp3[15]).intl;
      tmp31 = undefined;
      const tmp29 = legacyIconUrlByBadgeId;
      if (mapped.length > 0) {
        tmp31 = formatToPlainStringResult;
      }
      items4 = [mapped1, ];
      let tmp32 = diff > 0;
      if (tmp32) {
        const _HermesInternal2 = HermesInternal;
        const obj10 = { variant: "body-md/medium", children: "+" + diff };
        const Text2 = tmp5(tmp3[17]).Text;
        tmp32 = ref(Text2, obj10);
      }
      items4[1] = tmp32;
      tmp23Result1 = tmp29(tmp2Result2, obj9);
    } else {
      const obj11 = { label: intl2.string(autoOpen(analyticsLocations[15]).t.l6w3Vj), labelTrailing: ref(autoOpen(analyticsLocations[18]).UserProfileEditFormLabelBadges, obj12), content: tmp24(tmp25, obj13), accessibilityValue: tmp27, onPress };
      const UserProfileEditFormButton = tmp5(tmp3[18]).UserProfileEditFormButton;
      intl2 = tmp5(tmp3[15]).intl;
      obj13 = { style: tmp.content, "aria-hidden": true, children: items5 };
      items5 = [mapped1, ];
      let tmp23Result = diff > 0;
      obj12 = { showNewBadge: tmp9 };
      tmp24 = legacyIconUrlByBadgeId;
      tmp25 = onPress;
      if (tmp23Result) {
        const _HermesInternal = HermesInternal;
        const obj14 = { variant: "body-md/normal", color: "mobile-text-heading-primary", style: tmp.overflowCount, children: "+" + diff };
        const Text = tmp5(tmp3[17]).Text;
        tmp23Result = tmp23(Text, obj14);
      }
      items5[1] = tmp23Result;
      tmp27 = undefined;
      if (mapped.length > 0) {
        tmp27 = { text: formatToPlainStringResult };
        const obj15 = { text: formatToPlainStringResult };
      }
      tmp23Result1 = tmp23(UserProfileEditFormButton, obj11);
    }
    return tmp23Result1;
  }
};
