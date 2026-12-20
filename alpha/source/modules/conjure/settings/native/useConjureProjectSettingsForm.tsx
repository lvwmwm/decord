// Module ID: 10944
// Function ID: 10945
// Name: useConjureProjectSettingsForm
// Dependencies: [5, 19, 17, 5206, 1071, 21, 5299, 575, 10945, 10975, 504, 1114, 4434, 5736, 10976, 2127, 10976, 10977, 5827, 10980, 10982, 7015, 6924, 10989, 6923, 5454, 10990, 10995, 10998, 2]
// Exports: default

// Module 10944 (useConjureProjectSettingsForm)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl11 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5454 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ConjureSharingModeSheet from "ConjureSharingModeSheet" /* 10976 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5206 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, closure_0;

let c9;
let metroImportAll;
let obj2;
let obj3;
const View = react_native.View;
const DEFAULT_ROLE_COLOR_HEX = Constants.DEFAULT_ROLE_COLOR_HEX;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { content: obj2, collaboratorRolesSubLabel: obj3 };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/settings/native/useConjureProjectSettingsForm.tsx");

export default function useConjureProjectSettingsForm(projectId, arg1) {
  let TableCheckboxRow2;
  let TableCheckboxRow3;
  let _undefined;
  let c5;
  let canChangeSharing;
  let canSave;
  let checkingAppInGuild;
  let coverURL;
  let description;
  let description1;
  let experimentalError;
  let handleCoverChange;
  let handleCoverRemove;
  let handleDescriptionChange;
  let handleIconChange;
  let handleIconRemove;
  let handleLiveReloadChange;
  let handleNameChange;
  let handleRequireHostApprovalChange;
  let handleSharingModeChange;
  let hostApproval;
  let iconURL;
  let intl;
  let intl10;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let isGuildCollaboration;
  let items5;
  let items7;
  let items8;
  let liveReload;
  let name;
  let nameChanged;
  let nameError;
  let obj14;
  let obj20;
  let obj23;
  let obj25;
  let obj27;
  let obj54;
  let saveError;
  let saving;
  let selectedRoleIds;
  let sharingMode;
  let submit;
  let supportsCollaboration;
  let supportsCollaboratorRoles;
  let supportsVisibility;
  let tmp19Result;
  _require = arg1;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.readOnly;
  if (flag === undefined) {
    flag = false;
  }
  sharingMode = undefined;
  let sharingOptions;
  selectedRoleIds = undefined;
  c5 = undefined;
  handleSharingModeChange = undefined;
  let stateFromStoresArray;
  let tmp = closure_10();
  let tmp2 = sharingMode;
  const tmp3 = sharingOptions;
  const tmp4 = sharingMode(sharingOptions[8])(projectId, arg1);
  ({ liveReload, sharingMode } = tmp4);
  sharingOptions = tmp4.sharingOptions;
  ({ isGuildCollaboration, selectedRoleIds } = tmp4);
  const showsManageServerDefault = tmp4.showsManageServerDefault;
  ({ supportsVisibility, saving, saveError, experimentalError, handleFlagChange: c5, handleSharingModeChange } = tmp4);
  const handleRoleSelectionChange = tmp4.handleRoleSelectionChange;
  const ensureAppInGuild = tmp4.ensureAppInGuild;
  let tmp5 = saving;
  ({ iconURL, coverURL, description, hostApproval, name, nameError, nameChanged, canChangeSharing, supportsCollaboration, supportsCollaboratorRoles, checkingAppInGuild, canSave, handleIconChange, handleIconRemove, handleCoverChange, handleCoverRemove, handleNameChange, handleDescriptionChange, handleLiveReloadChange, handleRequireHostApprovalChange, submit } = tmp4);
  if (!saving) {
    tmp5 = flag;
  }
  let obj2 = require("useConjureManagedCopy");
  const isConjureManagedCopy = obj2.useIsConjureManagedCopy(projectId);
  let obj3 = require("get initialized");
  let items = [handleSharingModeChange];
  const items1 = [arg1, selectedRoleIds];
  stateFromStoresArray = obj3.useStateFromStoresArray(items, () => {
    let items;
    if (null == closure_0) {
      items = [];
    } else {
      items = GuildRoleStore.getManyRoles(tmp, selectedRoleIds);
    }
    return items;
  }, items1);
  let obj4 = showsManageServerDefault;
  const items2 = [stateFromStoresArray, showsManageServerDefault];
  const memo = showsManageServerDefault.useMemo(() => {
    let intl;
    let mapped;
    const tmp = showsManageServerDefault;
    if (tmp) {
      let obj = { id: "anyone_with_manage_server", label: intl.string(_modDef4434.Ukbq9W) };
      intl = intl11.intl;
      const items = [obj];
      mapped = items;
    } else {
      mapped = stateFromStoresArray.map((id) => {
        let primaryColor;
        const colorStrings = id.colorStrings;
        const obj = { id: id.id, label: id.name, icon: { type: "role", color: primaryColor } };
        primaryColor = undefined;
        if (colorStrings != null) {
          primaryColor = colorStrings.primaryColor;
        }
        if (primaryColor == null) {
          primaryColor = id.colorString;
        }
        if (primaryColor == null) {
          primaryColor = handleRoleSelectionChange;
        }
        return obj;
      });
    }
    return mapped;
  }, items2);
  const found = sharingOptions.find((value) => value.value === sharingMode);
  const items3 = [handleSharingModeChange, sharingMode, sharingOptions];
  const callback = obj4.useCallback(() => {
    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
    ActionSheetActionCreatorsDefault;
    const obj = {
      options: sharingOptions,
      value: sharingMode,
      onChange(arg0) {
        return handleSharingModeChange(arg0);
      }
    };
    const tmp2 = asyncRequire(10976, dependencyMap.paths);
    openLazy(tmp2, ConjureSharingModeSheet.CONJURE_SHARING_MODE_SHEET_KEY, obj, "stack");
  }, items3);
  const items4 = [ensureAppInGuild, arg1, handleRoleSelectionChange, selectedRoleIds];
  const tmp14 = c5;
  let obj5 = { style: tmp.content, children: items5 };
  let tmp15 = null;
  const callback1 = obj4.useCallback(selectedRoleIds(function*(arg0, value) {
    let c2;
    let v1;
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
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === sharingMode) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = tmp;
            if (null != closure_0) {
              sharingOptions = 1;
              sharingMode = 2;
              c3 = 1;
              const obj4 = { value: ensureAppInGuild(), done: false };
              return obj4;
            }
          }
        } else if (1 === tmp4) {
          sharingOptions = 0;
          c3 = 3;
          return { value: "JSON", done: null };
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          sharingOptions = 0;
          c3 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          sharingOptions = 0;
          if (value) {
            const obj = { guildId: closure_128_0, initialSelectedRoleIds: closure_128_3, onSave: closure_128_7 };
            sharingMode(sharingOptions[17])(obj);
          } else {
            c3 = 3;
            return { value: "JSON", done: null };
          }
        }
        c3 = 3;
        return { value: "JSON", done: null };
      } catch (tmp14) {
        if (0 === sharingOptions) {
          c3 = 3;
          throw tmp14;
        } else {
          sharingMode = 1;
        }
      }
    }
  }), items4);
  if (flag) {
    const obj6 = { variant: "body-sm/normal", color: "text-muted", children: intl.string(tmp2(tmp3[12]).s7VnVF) };
    const Text = tmp6(tmp3[18]).Text;
    intl = tmp6(tmp3[11]).intl;
    tmp15 = ensureAppInGuild(Text, obj6);
  }
  items5 = [tmp15, , , , , , , , ];
  let tmp17 = null;
  if (isConjureManagedCopy) {
    const obj7 = { projectId };
    tmp17 = ensureAppInGuild(tmp2(tmp3[19]), obj7);
  }
  items5[1] = tmp17;
  items5[2] = ensureAppInGuild(require("ConjureAppIdentity").ConjureAppIdentitySection, { iconURL, onIconChange: handleIconChange, onIconRemove: handleIconRemove, coverURL, onCoverChange: handleCoverChange, onCoverRemove: handleCoverRemove, name, nameError, onNameChange: handleNameChange, description, onDescriptionChange: handleDescriptionChange, disabled: tmp5 });
  let tmp19Result9 = null;
  if (supportsVisibility) {
    tmp19Result9 = null;
    if (!isConjureManagedCopy) {
      const TableRowGroup = tmp6(tmp3[21]).TableRowGroup;
      const obj8 = { label: intl2.string(tmp2(tmp3[12]).SOmT0e), subLabel: description1, trailing: tmp19Result, arrow: !(tmp5 || !canChangeSharing), disabled: tmp5 || !canChangeSharing, onPress: callback };
      const TableRow = tmp6(tmp3[22]).TableRow;
      intl2 = tmp6(tmp3[11]).intl;
      description1 = undefined;
      if (found != null) {
        description1 = found.description;
      }
      tmp19Result = undefined;
      if (null != found) {
        const obj9 = { text: found.label };
        tmp19Result = tmp19(tmp6(tmp3[22]).TableRow.TrailingText, obj9);
      }
      const obj10 = { hasIcons: false, children: ensureAppInGuild(TableRow, obj8) };
      tmp19Result9 = tmp19(TableRowGroup, obj10);
    }
  }
  items5[3] = tmp19Result9;
  let tmp19Result10 = null;
  if (!flag) {
    const obj11 = { projectId };
    tmp19Result10 = tmp19(tmp2(tmp3[23]), obj11);
  }
  items5[4] = tmp19Result10;
  let tmp13Result = null;
  if (supportsVisibility) {
    tmp13Result = null;
    if (supportsCollaboration) {
      const TableRowGroup2 = tmp6(tmp3[21]).TableRowGroup;
      const obj12 = {
        label: intl3.string(tmp2(tmp3[12]).lVvR4E),
        subLabel: intl4.string(tmp2(tmp3[12]).SQZGoV),
        checked: isGuildCollaboration,
        disabled: tmp5,
        onPress(arg0) {
              return _undefined(ConjureProjectTypes.ConjureProjectFlags.GUILD_COLLABORATION, arg0);
            }
      };
      const TableCheckboxRow = tmp6(tmp3[24]).TableCheckboxRow;
      intl3 = tmp6(tmp3[11]).intl;
      intl4 = tmp6(tmp3[11]).intl;
      const items6 = [tmp19(TableCheckboxRow, obj12), ];
      let tmp19Result12 = null;
      if (supportsCollaboratorRoles) {
        tmp19Result12 = null;
        if (isGuildCollaboration) {
          const obj13 = { label: intl5.string(tmp2(tmp3[12])["pO3+p5"]), subLabel: stateFromStoresArray(tmp14, obj14), arrow: true, disabled: tmp5 || checkingAppInGuild, onPress: callback1 };
          const TableRow2 = tmp6(tmp3[22]).TableRow;
          intl5 = tmp6(tmp3[11]).intl;
          obj14 = { style: tmp.collaboratorRolesSubLabel, children: items7 };
          const obj15 = { variant: "body-xs/medium", color: "text-subtle", children: intl6.string(tmp2(tmp3[12]).AXPSq7) };
          const Text2 = tmp6(tmp3[18]).Text;
          intl6 = tmp6(tmp3[11]).intl;
          items7 = [tmp19(Text2, obj15), ];
          let tmp19Result11 = null;
          if (memo.length > 0) {
            const obj16 = { label: intl7.string(tmp2(tmp3[12])["pO3+p5"]), items: memo, size: "xs" };
            const TagGroup = tmp6(tmp3[26]).TagGroup;
            intl7 = tmp6(tmp3[11]).intl;
            tmp19Result11 = tmp19(TagGroup, obj16);
          }
          items7[1] = tmp19Result11;
          tmp19Result12 = tmp19(TableRow2, obj13);
        }
      }
      const obj17 = { hasIcons: false, children: items6 };
      items6[1] = tmp19Result12;
      tmp13Result = tmp13(TableRowGroup2, obj17);
    }
  }
  items5[5] = tmp13Result;
  let tmp19Result13 = null;
  if (liveReload.available) {
    const obj18 = { hasIcons: false, children: ensureAppInGuild(TableCheckboxRow2, obj20) };
    const TableRowGroup3 = tmp6(tmp3[21]).TableRowGroup;
    obj20 = { label: intl8.string(tmp2(tmp3[12]).eEo0ye), subLabel: null, checked: null, disabled: tmp5, onPress: handleLiveReloadChange };
    TableCheckboxRow2 = tmp6(tmp3[24]).TableCheckboxRow;
    intl8 = tmp6(tmp3[11]).intl;
    ({ description: obj19.subLabel, checked: obj19.checked } = liveReload);
    tmp19Result13 = tmp19(TableRowGroup3, obj18);
  }
  items5[6] = tmp19Result13;
  let tmp19Result14 = null;
  if (!flag) {
    const obj21 = { projectId };
    tmp19Result14 = tmp19(tmp2(tmp3[27]), obj21);
  }
  items5[7] = tmp19Result14;
  let tmp19Result15 = null;
  if (null != saveError) {
    const obj22 = { accessibilityRole: "alert", children: ensureAppInGuild(require("Text/Text").Text, obj23) };
    obj23 = { variant: "body-xs/normal", color: "text-feedback-critical", children: saveError };
    tmp19Result15 = tmp19(tmp14, obj22);
  }
  items5[8] = tmp19Result15;
  const obj24 = { fields: stateFromStoresArray(tmp14, obj5), experimentalFields: stateFromStoresArray(tmp14, obj25), canSave, saving, nameChanged, submit };
  obj25 = { style: tmp.content, children: items8 };
  const obj26 = { hasIcons: false, children: ensureAppInGuild(TableCheckboxRow3, obj27) };
  const TableRowGroup4 = tmp6(tmp3[21]).TableRowGroup;
  obj27 = { label: intl9.string(tmp2(tmp3[12]).mpjaVm), subLabel: intl10.string(tmp2(tmp3[12])["2PxChh"]), checked: hostApproval.checked, disabled: saving, onPress: handleRequireHostApprovalChange };
  TableCheckboxRow3 = tmp6(tmp3[24]).TableCheckboxRow;
  intl9 = tmp6(tmp3[11]).intl;
  intl10 = tmp6(tmp3[11]).intl;
  items8 = [tmp19(TableRowGroup4, obj26), , ];
  const obj28 = { projectId };
  items8[1] = ensureAppInGuild(require("host_approval/ConjureHostApproval").ConjureAllowedHostsSetting, obj28);
  let tmp19Result16 = null;
  if (null != experimentalError) {
    const obj29 = { accessibilityRole: "alert", children: ensureAppInGuild(require("Text/Text").Text, obj54) };
    obj54 = { variant: "body-xs/normal", color: "text-feedback-critical", children: experimentalError };
    tmp19Result16 = tmp19(tmp14, obj29);
  }
  items8[2] = tmp19Result16;
  return obj24;
};
