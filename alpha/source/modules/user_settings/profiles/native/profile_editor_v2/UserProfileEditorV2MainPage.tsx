// Module ID: 17079
// Function ID: 17080
// Name: UserProfileEditorV2MainPage
// Dependencies: [19, 17, 10645, 8901, 8027, 5311, 5262, 1392, 1081, 1071, 21, 5398, 575, 7518, 11956, 8903, 17080, 17024, 17081, 1114, 8904, 17082, 17087, 504, 15890, 2183, 5598, 17093, 9000, 2]
// Exports: default

// Module 17079 (UserProfileEditorV2MainPage)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7518 */;
import UserProfileSettingsActionCreators from "UserProfileSettingsActionCreators" /* 8904 */;
import useSafeAreaAvoidingInputsDefault from "useSafeAreaAvoidingInputs" /* 11956 */;
import useProfileEditorBadgesDefault from "useProfileEditorBadges" /* 17024 */;
import useScrollToUserProfileEditFormSectionDefault from "useScrollToUserProfileEditFormSection" /* 17080 */;
import UserProfileEditFormTextFieldDefault from "UserProfileEditFormTextField" /* 17081 */;
import UserProfilePrimaryGuildEditButtonDefault from "UserProfilePrimaryGuildEditButton" /* 17082 */;
import UserProfileBadgesEditButtonDefault from "UserProfileBadgesEditButton" /* 17087 */;
import react from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10645 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8901 */;
import UserProfileStore from "UserProfileStore" /* 8027 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import UserStore from "UserStore" /* 1392 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let map1;
let obj2;
let unpackModuleId;
function useKeyboardAvoidingTextFields(scrollViewRef) {
  let items;
  let obj2;
  let obj6;
  let tmp4;
  const insets = useSafeAreaInsetsKeyboardAwareDefault({ includeKeyboardHeight: true }).insets;
  const ref = react.useRef(null);
  const ref1 = react.useRef(null);
  const ref2 = react.useRef(null);
  const PX_16 = nativeDefault.space.PX_16;
  const obj = { nameRef: ref, pronounsRef: ref1, bioRef: ref2, onFocus: tmp4(obj2).onFocus };
  obj2 = { insets, inputs: items, scrollViewRef };
  items = [, , ];
  const obj3 = { ref, offset: { type: "toRef", ref: ref1, extraOffset: PX_16 } };
  items[0] = obj3;
  const obj4 = { ref: ref1, offset: { type: "toRef", ref: ref2, extraOffset: PX_16 } };
  items[1] = obj4;
  const obj5 = { ref: ref2, offset: obj6 };
  obj6 = { type: "toValue", value: nativeDefault.space.PX_64 };
  items[2] = obj5;
  tmp4 = useSafeAreaAvoidingInputsDefault;
  return obj;
}
function MainProfileFields(arg0) {
  let bioRef;
  let closure_0;
  let disabled;
  let displayProfile;
  let errors;
  let first;
  let first3;
  let first4;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let nameRef;
  let ownsAnyBadge;
  let pendingBadges;
  let pendingCatalogBadges;
  let pendingChanges;
  let pronounsRef;
  let scrollViewRef;
  let str;
  let str2;
  let str3;
  let user;
  ({ user, displayProfile, pendingChanges, errors, scrollViewRef, disabled } = arg0);
  _require = undefined;
  const tmp = closure_17();
  let obj = require("BioMaxLengthExperiment");
  const bioMaxLength = obj.useBioMaxLength({ location: "profile_editor_text_fields" });
  const tmp5 = useKeyboardAvoidingTextFields(scrollViewRef);
  const onFocus = tmp5.onFocus;
  ({ nameRef, pronounsRef, bioRef } = tmp5);
  const field = ProfileCustomizationNavigationStore.useField("scrollPosition");
  _require = useScrollToUserProfileEditFormSectionDefault(scrollViewRef, field);
  let obj2 = { style: tmp.fields, children: items };
  ({ pendingBadges, pendingCatalogBadges, ownsAnyBadge } = useProfileEditorBadgesDefault(user.id, displayProfile));
  const obj3 = {
    inputRef: nameRef,
    label: intl.string(require("intl").t["9AjdkD"]),
    errorMessage: first,
    value: str,
    onFocus,
    onChange(globalName) {
      const obj = closure_0(dependencyMap[20]);
      const obj2 = { globalName };
      return obj.setPendingChanges(obj2);
    },
    placeholder: user.toString(),
    maxLength,
    disabled
  };
  useProfileEditorBadgesDefault(user.id, displayProfile);
  const tmp12 = UserProfileEditFormTextFieldDefault;
  intl = require("intl").intl;
  const username = errors.username;
  first = undefined;
  const tmp10 = View;
  const tmp9 = closure_16;
  if (username != null) {
    first = username[0];
  }
  if (first == null) {
    const global_name = errors.global_name;
    let first1;
    if (global_name != null) {
      first1 = global_name[0];
    }
    first = first1;
  }
  if (first == null) {
    const nick = errors.nick;
    let first2;
    if (nick != null) {
      first2 = nick[0];
    }
    first = first2;
  }
  str = pendingChanges.pendingGlobalName;
  if (str == null) {
    str = user.globalName;
  }
  if (str == null) {
    str = "";
  }
  items = [closure_15(tmp12, obj3), , , , ];
  const obj4 = {
    inputRef: pronounsRef,
    label: intl2.string(require("intl").t["+T3RI/"]),
    errorMessage: first3,
    value: str2,
    onFocus,
    onChange(pronouns) {
      const obj = closure_0(dependencyMap[20]);
      const obj2 = { pronouns };
      return obj.setPendingChanges(obj2);
    },
    placeholder: intl3.string(require("intl").t["76Aqhl"]),
    maxLength: maxLength2,
    spellCheck: false,
    autoCorrect: false,
    disabled
  };
  const tmp7Result = UserProfileEditFormTextFieldDefault;
  intl2 = tmp2(1114).intl;
  const pronouns = errors.pronouns;
  first3 = undefined;
  if (pronouns != null) {
    first3 = pronouns[0];
  }
  str2 = pendingChanges.pendingPronouns;
  if (str2 == null) {
    let pronouns1;
    if (displayProfile != null) {
      pronouns1 = displayProfile.pronouns;
    }
    str2 = pronouns1;
  }
  if (str2 == null) {
    str2 = "";
  }
  intl3 = tmp2(1114).intl;
  items[1] = closure_15(tmp7Result, obj4);
  const obj5 = {
    user,
    pendingPrimaryGuildId: pendingChanges.pendingPrimaryGuildId,
    disabled,
    isUserProfileEditingRefresh: true,
    containerRef(bounties) {
      return closure_0(unpackModuleId.GUILD_TAG, bounties);
    }
  };
  items[2] = closure_15(UserProfilePrimaryGuildEditButtonDefault, obj5);
  items[3] = closure_15(UserProfileBadgesEditButtonDefault, { badges: pendingBadges, catalogBadges: pendingCatalogBadges, ownsAnyBadge, disabled, isUserProfileEditingRefresh: true });
  const obj6 = {
    inputRef: bioRef,
    label: intl4.string(require("intl").t.ZzAR2Y),
    errorMessage: first4,
    value: str3,
    onFocus,
    onChange(bio) {
      const obj = closure_0(dependencyMap[20]);
      const obj2 = { bio };
      return obj.setPendingChanges(obj2);
    },
    maxLength: bioMaxLength,
    numberOfLines: 5,
    disabled
  };
  const tmp7Result2 = UserProfileEditFormTextFieldDefault;
  intl4 = tmp2(1114).intl;
  const bio = errors.bio;
  first4 = undefined;
  if (bio != null) {
    first4 = bio[0];
  }
  str3 = pendingChanges.pendingBio;
  if (str3 == null) {
    let bio1;
    if (displayProfile != null) {
      bio1 = displayProfile.bio;
    }
    str3 = bio1;
  }
  if (str3 == null) {
    str3 = "";
  }
  items[4] = closure_15(tmp7Result2, obj6);
  return tmp9(tmp10, obj2);
}
function GuildProfileFields(user) {
  let bioRef;
  let disabled;
  let displayProfile;
  let errors;
  let first;
  let first1;
  let first2;
  let guild;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items2;
  let nameRef;
  let onFocus;
  let pendingChanges;
  let pendingNickname;
  let pronounsRef;
  let str;
  let str2;
  let str3;
  let str4;
  let tmp15;
  let tmp8Result;
  user = user.user;
  ({ guild, displayProfile, pendingChanges, errors, disabled } = user);
  const scrollViewRef = user.scrollViewRef;
  const id = guild.id;
  const tmp = closure_17();
  let obj = user(8903);
  const bioMaxLength = obj.useBioMaxLength({ location: "profile_editor_text_fields" });
  ({ onFocus, nameRef, pronounsRef, bioRef } = useKeyboardAvoidingTextFields(scrollViewRef));
  useKeyboardAvoidingTextFields(scrollViewRef);
  let obj2 = user(504);
  const items = [GuildMemberStore];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    const member = GuildMemberStore.getMember(id, user.id);
    let str;
    if (member != null) {
      str = member.nick;
    }
    if (str == null) {
      str = "";
    }
    return str;
  });
  const items1 = [UserProfileStore];
  const obj3 = user(504);
  const stateFromStores1 = obj3.useStateFromStores(items1, () => UserProfileStore.getGuildMemberProfile(user.id, id));
  const obj4 = user(15890);
  const canEditNickname = obj4.useGuildActionSheetPermissions(guild).canEditNickname;
  const obj6 = { style: tmp.fields, children: items2 };
  const obj5 = id(2183);
  const result = obj5.canUsePremiumGuildMemberProfile(user);
  const obj7 = {
    inputRef: nameRef,
    label: intl.string(user(1114).t.me1lRk),
    errorMessage: first,
    value: pendingNickname,
    onFocus,
    onChange(nickname) {
      const obj = UserProfileSettingsActionCreators;
      const obj2 = { guildId: id, nickname };
      return obj.setPendingChanges(obj2);
    },
    placeholder: tmp8Result.getName(user),
    maxLength,
    disabled: tmp15
  };
  const tmp13 = id(17081);
  intl = user(1114).intl;
  const nick = errors.nick;
  first = undefined;
  const tmp10 = closure_16;
  const tmp11 = View;
  if (nick != null) {
    first = nick[0];
  }
  pendingNickname = pendingChanges.pendingNickname;
  if (pendingNickname == null) {
    pendingNickname = stateFromStores;
  }
  tmp15 = !canEditNickname;
  tmp8Result = id(5598);
  if (canEditNickname) {
    tmp15 = disabled;
  }
  items2 = [closure_15(tmp13, obj7), , ];
  const obj8 = {
    inputRef: pronounsRef,
    label: intl2.string(user(1114).t["+T3RI/"]),
    errorMessage: first1,
    description: intl3.string(user(1114).t.NZqtIp),
    value: str,
    onFocus,
    onChange(pronouns) {
      const obj = UserProfileSettingsActionCreators;
      const obj2 = { guildId: id, pronouns };
      return obj.setPendingChanges(obj2);
    },
    placeholder: str2,
    maxLength: maxLength2,
    spellCheck: false,
    autoCorrect: false,
    disabled
  };
  const tmp8Result3 = id(17081);
  intl2 = tmp2(1114).intl;
  const pronouns = errors.pronouns;
  first1 = undefined;
  if (pronouns != null) {
    first1 = pronouns[0];
  }
  intl3 = tmp2(1114).intl;
  str = pendingChanges.pendingPronouns;
  if (str == null) {
    let pronouns1;
    if (stateFromStores1 != null) {
      pronouns1 = stateFromStores1.pronouns;
    }
    str = pronouns1;
  }
  if (str == null) {
    str = "";
  }
  str2 = undefined;
  if (displayProfile != null) {
    str2 = displayProfile._userProfile.pronouns;
  }
  if (str2 == null) {
    str2 = "";
  }
  items2[1] = closure_15(tmp8Result3, obj8);
  let tmp12Result = null;
  if (result) {
    const obj9 = {
      inputRef: bioRef,
      label: intl4.string(user(1114).t.ZzAR2Y),
      errorMessage: first2,
      description: intl5.string(user(1114).t.S5O8U2),
      value: str3,
      onFocus,
      onChange(bio) {
          const obj = UserProfileSettingsActionCreators;
          const obj2 = { guildId: id, bio };
          return obj.setPendingChanges(obj2);
        },
      placeholder: str4,
      maxLength: bioMaxLength,
      numberOfLines: 5,
      disabled
    };
    const tmp8Result4 = id(17081);
    intl4 = tmp2(1114).intl;
    const bio = errors.bio;
    first2 = undefined;
    if (bio != null) {
      first2 = bio[0];
    }
    intl5 = tmp2(1114).intl;
    str3 = pendingChanges.pendingBio;
    if (str3 == null) {
      let bio1;
      if (stateFromStores1 != null) {
        bio1 = stateFromStores1.bio;
      }
      str3 = bio1;
    }
    if (str3 == null) {
      str3 = "";
    }
    str4 = undefined;
    if (displayProfile != null) {
      str4 = displayProfile._userProfile.bio;
    }
    if (str4 == null) {
      str4 = "";
    }
    tmp12Result = tmp12(tmp8Result4, obj9);
  }
  items2[2] = tmp12Result;
  return tmp10(tmp11, obj6);
}
const View = react_native.View;
({ ProfileCustomizationScrollPositions: unpackModuleId, ProfileCustomizationSubsection: closure_12 } = UserSettingsConstants);
({ DISPLAY_NAME_MAX_LENGTH: map1, PRONOUNS_MAX_LENGTH: closure_14 } = Constants);
({ jsx: closure_15, jsxs: closure_16 } = Fragment);
let obj = { fields: obj2 };
obj2 = { rowGap: nativeDefault.space.PX_24 };
let closure_17 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2MainPage.tsx");

export default function UserProfileEditorV2MainPage(arg0) {
  let closure_0;
  let currentUser;
  let editingDisabled;
  let scrollViewRef;
  _require = undefined;
  ({ scrollViewRef, editingDisabled } = arg0);
  const items = [UserStore];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  const tmp2 = ProfileCustomizationNavigationStore.useField("subsection") === constants2.GUILD;
  _require = tmp2;
  const items1 = [UserProfileSettingsStore];
  const items2 = [tmp2];
  const obj2 = require("get initialized");
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    let selectedGuildId;
    if (closure_0) {
      selectedGuildId = UserProfileSettingsStore.selectedGuildId;
    }
    return selectedGuildId;
  }, items2);
  const items3 = [GuildStore];
  const items4 = [stateFromStores1];
  const obj3 = require("get initialized");
  const stateFromStores2 = obj3.useStateFromStores(items3, () => {
    let guild = null;
    if (null != stateFromStores1) {
      guild = GuildStore.getGuild(tmp);
    }
    return guild;
  }, items4);
  const items5 = [UserProfileSettingsStore];
  const items6 = [stateFromStores1];
  const obj4 = require("get initialized");
  const stateFromStores3 = obj4.useStateFromStores(items5, () => UserProfileSettingsStore.getPendingChanges(stateFromStores1), items6);
  const tmp6 = stateFromStores1(17093)(stateFromStores1);
  stateFromStores1(9000);
  if (stateFromStores != null) {
    const id = stateFromStores.id;
  }
  if (null == stateFromStores) {
    return null;
  } else {
    let tmp14;
    if (tmp2) {
      if (null == stateFromStores2) {
        return null;
      }
    }
    const obj5 = { user: stateFromStores, displayProfile: tmp8, pendingChanges: stateFromStores3, errors: tmp6, scrollViewRef, disabled: editingDisabled };
    if (null != stateFromStores2) {
      const obj6 = { guild: stateFromStores2 };
      const merged = Object.assign(obj5);
      tmp14 = closure_15(GuildProfileFields, obj6, stateFromStores2.id);
    } else {
      const obj7 = {};
      const merged1 = Object.assign(obj5);
      tmp14 = closure_15(MainProfileFields, obj7);
    }
    return tmp14;
  }
};
