// Module ID: 11072
// Function ID: 11073
// Name: useConjureProjectSettingsForm
// Dependencies: [5, 19, 17, 5305, 1071, 21, 5398, 575, 11073, 11148, 11149, 11154, 504, 1114, 4499, 5835, 11160, 2128, 11160, 11161, 5926, 11164, 11166, 7114, 7880, 7023, 11173, 7022, 5553, 11175, 11180, 11183, 2]
// Exports: default

// Module 11072 (useConjureProjectSettingsForm)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl13 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import captureConjureAppCoverDefault from "captureConjureAppCover" /* 11149 */;
import ConjureSharingModeSheet from "ConjureSharingModeSheet" /* 11160 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5305 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c3, importDefault;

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
  let TableSwitchRow;
  let _undefined;
  let c6;
  let callback3;
  let canChangeSharing;
  let canSave;
  let checkingAppInGuild;
  let closure_1;
  let coverFromScreenshot;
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
  let handleScreenshotCoverChange;
  let handleSharingModeChange;
  let hostApproval;
  let iconURL;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let isGuildCollaboration;
  let items6;
  let items8;
  let items9;
  let liveReload;
  let name;
  let nameChanged;
  let nameError;
  let obj16;
  let obj22;
  let obj25;
  let obj28;
  let obj31;
  let obj9;
  let saveError;
  let saving;
  let selectedRoleIds;
  let sharingMode;
  let supportsCollaboration;
  let supportsCollaboratorRoles;
  let supportsVisibility;
  let tmp21Result10;
  _require = projectId;
  importDefault = arg1;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.readOnly;
  if (flag === undefined) {
    flag = false;
  }
  sharingMode = undefined;
  selectedRoleIds = undefined;
  c6 = undefined;
  handleSharingModeChange = undefined;
  let submit;
  let stateFromStoresArray;
  let submit2;
  let tmp = submit();
  let tmp2 = importDefault;
  const tmp3 = sharingMode;
  const tmp4 = require("useConjureProjectSettingsDraft")(projectId, arg1);
  ({ liveReload, sharingMode } = tmp4);
  const sharingOptions = tmp4.sharingOptions;
  ({ isGuildCollaboration, selectedRoleIds } = tmp4);
  const showsManageServerDefault = tmp4.showsManageServerDefault;
  ({ supportsVisibility, saving, saveError, experimentalError, canSave, handleFlagChange: c6, handleSharingModeChange } = tmp4);
  const handleRoleSelectionChange = tmp4.handleRoleSelectionChange;
  const ensureAppInGuild = tmp4.ensureAppInGuild;
  submit = tmp4.submit;
  let tmp5 = saving;
  ({ iconURL, coverURL, coverFromScreenshot, description, hostApproval, name, nameError, nameChanged, canChangeSharing, supportsCollaboration, supportsCollaboratorRoles, checkingAppInGuild, handleIconChange, handleIconRemove, handleCoverChange, handleScreenshotCoverChange, handleCoverRemove, handleNameChange, handleDescriptionChange, handleLiveReloadChange, handleRequireHostApprovalChange } = tmp4);
  if (!saving) {
    tmp5 = flag;
  }
  let obj2 = require("useConjureManagedCopy");
  const isConjureManagedCopy = obj2.useIsConjureManagedCopy(projectId);
  let obj3 = selectedRoleIds;
  let items = [projectId];
  const callback = selectedRoleIds.useCallback(() => captureConjureAppCoverDefault(projectId, { refresh: true, skipClientCapture: true }), items);
  const tmp9 = tmp2(tmp3[11])(projectId);
  let obj4 = require("get initialized");
  const items1 = [c6];
  const items2 = [arg1, selectedRoleIds];
  stateFromStoresArray = obj4.useStateFromStoresArray(items1, () => {
    let items;
    if (null == closure_1) {
      items = [];
    } else {
      items = GuildRoleStore.getManyRoles(tmp, selectedRoleIds);
    }
    return items;
  }, items2);
  const items3 = [stateFromStoresArray, showsManageServerDefault];
  const memo = selectedRoleIds.useMemo(() => {
    let intl;
    let mapped;
    const tmp = showsManageServerDefault;
    if (tmp) {
      let obj = { id: "anyone_with_manage_server", label: intl.string(_modDef4499.Ukbq9W) };
      intl = intl13.intl;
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
          primaryColor = handleSharingModeChange;
        }
        return obj;
      });
    }
    return mapped;
  }, items3);
  const found = sharingOptions.find((value) => value.value === sharingMode);
  const items4 = [handleSharingModeChange, sharingMode, sharingOptions];
  const callback1 = obj3.useCallback(() => {
    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
    ActionSheetActionCreatorsDefault;
    const obj = {
      options: sharingOptions,
      value: sharingMode,
      onChange(arg0) {
        return handleSharingModeChange(arg0);
      }
    };
    const tmp2 = asyncRequire(11160, dependencyMap.paths);
    openLazy(tmp2, ConjureSharingModeSheet.CONJURE_SHARING_MODE_SHEET_KEY, obj, "stack");
  }, items4);
  const items5 = [ensureAppInGuild, arg1, handleRoleSelectionChange, selectedRoleIds];
  let obj5 = { style: tmp.content, children: items6 };
  let tmp17 = null;
  const callback2 = obj3.useCallback(sharingOptions(function*(arg0, value) {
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
        if (0 === c1) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_0 = tmp;
            if (null != closure_1) {
              sharingMode = 1;
              c1 = 2;
              c3 = 1;
              const obj4 = { value: ensureAppInGuild(), done: false };
              return obj4;
            }
          }
        } else if (1 === tmp4) {
          sharingMode = 0;
          c3 = 3;
          return { value: "JSON", done: null };
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          sharingMode = 0;
          c3 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          sharingMode = 0;
          if (value) {
            const obj = { guildId: closure_128_1, initialSelectedRoleIds: closure_128_4, onSave: closure_128_8 };
            c1(sharingMode[19])(obj);
          } else {
            c3 = 3;
            return { value: "JSON", done: null };
          }
        }
        c3 = 3;
        return { value: "JSON", done: null };
      } catch (tmp14) {
        if (0 === sharingMode) {
          c3 = 3;
          throw tmp14;
        } else {
          c1 = 1;
        }
      }
    }
  }), items5);
  if (flag) {
    const obj6 = { variant: "body-sm/normal", color: "text-muted", children: intl.string(tmp2(tmp3[14]).s7VnVF) };
    const Text = tmp6(tmp3[20]).Text;
    intl = tmp6(tmp3[13]).intl;
    tmp17 = handleRoleSelectionChange(Text, obj6);
  }
  items6 = [tmp17, , , , , , , , , ];
  let tmp19 = null;
  if (isConjureManagedCopy) {
    const obj7 = { projectId };
    tmp19 = handleRoleSelectionChange(tmp2(tmp3[21]), obj7);
  }
  items6[1] = tmp19;
  items6[2] = handleRoleSelectionChange(require("ConjureAppIdentity").ConjureAppIdentitySection, { iconURL, onIconChange: handleIconChange, onIconRemove: handleIconRemove, coverURL, coverFromScreenshot, onCoverChange: handleCoverChange, onScreenshotCover: handleScreenshotCoverChange, onCaptureCover: callback, onCoverRemove: handleCoverRemove, name, nameError, onNameChange: handleNameChange, description, onDescriptionChange: handleDescriptionChange, disabled: tmp5 });
  let tmp21Result = null;
  if (tmp9.available) {
    const obj8 = { hasIcons: false, children: handleRoleSelectionChange(TableSwitchRow, obj9) };
    const TableRowGroup = tmp6(tmp3[23]).TableRowGroup;
    obj9 = { label: intl2.string(tmp2(tmp3[14]).g3wbSF), subLabel: intl3.string(tmp2(tmp3[14]).Ptow8q), value: tmp9.checked, disabled: tmp5, onValueChange: tmp9.onChange };
    TableSwitchRow = tmp6(tmp3[24]).TableSwitchRow;
    intl2 = tmp6(tmp3[13]).intl;
    intl3 = tmp6(tmp3[13]).intl;
    tmp21Result = tmp21(TableRowGroup, obj8);
  }
  items6[3] = tmp21Result;
  let tmp21Result11 = null;
  if (supportsVisibility) {
    tmp21Result11 = null;
    if (!isConjureManagedCopy) {
      const TableRowGroup2 = tmp6(tmp3[23]).TableRowGroup;
      const obj10 = { label: intl4.string(tmp2(tmp3[14]).SOmT0e), subLabel: description1, trailing: tmp21Result10, arrow: !(tmp5 || !canChangeSharing), disabled: tmp5 || !canChangeSharing, onPress: callback1 };
      const TableRow = tmp6(tmp3[25]).TableRow;
      intl4 = tmp6(tmp3[13]).intl;
      description1 = undefined;
      if (found != null) {
        description1 = found.description;
      }
      tmp21Result10 = undefined;
      if (null != found) {
        const obj11 = { text: found.label };
        tmp21Result10 = tmp21(tmp6(tmp3[25]).TableRow.TrailingText, obj11);
      }
      const obj12 = { hasIcons: false, children: handleRoleSelectionChange(TableRow, obj10) };
      tmp21Result11 = tmp21(TableRowGroup2, obj12);
    }
  }
  items6[4] = tmp21Result11;
  let tmp21Result12 = null;
  if (!flag) {
    const obj13 = { projectId };
    tmp21Result12 = tmp21(tmp2(tmp3[26]), obj13);
  }
  items6[5] = tmp21Result12;
  let tmp15Result = null;
  if (supportsVisibility) {
    tmp15Result = null;
    if (supportsCollaboration) {
      const TableRowGroup3 = tmp6(tmp3[23]).TableRowGroup;
      const obj14 = {
        label: intl5.string(tmp2(tmp3[14]).lVvR4E),
        subLabel: intl6.string(tmp2(tmp3[14]).SQZGoV),
        checked: isGuildCollaboration,
        disabled: tmp5,
        onPress(arg0) {
              return _undefined(ConjureProjectTypes.ConjureProjectFlags.GUILD_COLLABORATION, arg0);
            }
      };
      const TableCheckboxRow = tmp6(tmp3[27]).TableCheckboxRow;
      intl5 = tmp6(tmp3[13]).intl;
      intl6 = tmp6(tmp3[13]).intl;
      const items7 = [handleRoleSelectionChange(TableCheckboxRow, obj14), ];
      let tmp21Result14 = null;
      if (supportsCollaboratorRoles) {
        tmp21Result14 = null;
        if (isGuildCollaboration) {
          const obj15 = { label: intl7.string(tmp2(tmp3[14])["pO3+p5"]), subLabel: ensureAppInGuild(showsManageServerDefault, obj16), arrow: true, disabled: tmp5 || checkingAppInGuild, onPress: callback2 };
          const TableRow2 = tmp6(tmp3[25]).TableRow;
          intl7 = tmp6(tmp3[13]).intl;
          obj16 = { style: tmp.collaboratorRolesSubLabel, children: items8 };
          const obj17 = { variant: "body-xs/medium", color: "text-subtle", children: intl8.string(tmp2(tmp3[14]).AXPSq7) };
          const Text2 = tmp6(tmp3[20]).Text;
          intl8 = tmp6(tmp3[13]).intl;
          items8 = [handleRoleSelectionChange(Text2, obj17), ];
          let tmp21Result13 = null;
          if (memo.length > 0) {
            const obj18 = { label: intl9.string(tmp2(tmp3[14])["pO3+p5"]), items: memo, size: "xs" };
            const TagGroup = tmp6(tmp3[29]).TagGroup;
            intl9 = tmp6(tmp3[13]).intl;
            tmp21Result13 = tmp21(TagGroup, obj18);
          }
          items8[1] = tmp21Result13;
          tmp21Result14 = tmp21(TableRow2, obj15);
        }
      }
      const obj19 = { hasIcons: false, children: items7 };
      items7[1] = tmp21Result14;
      tmp15Result = tmp15(TableRowGroup3, obj19);
    }
  }
  items6[6] = tmp15Result;
  let tmp21Result15 = null;
  if (liveReload.available) {
    const obj20 = { hasIcons: false, children: handleRoleSelectionChange(TableCheckboxRow2, obj22) };
    const TableRowGroup4 = tmp6(tmp3[23]).TableRowGroup;
    obj22 = { label: intl10.string(tmp2(tmp3[14]).eEo0ye), subLabel: null, checked: null, disabled: tmp5, onPress: handleLiveReloadChange };
    TableCheckboxRow2 = tmp6(tmp3[27]).TableCheckboxRow;
    intl10 = tmp6(tmp3[13]).intl;
    ({ description: obj21.subLabel, checked: obj21.checked } = liveReload);
    tmp21Result15 = tmp21(TableRowGroup4, obj20);
  }
  items6[7] = tmp21Result15;
  let tmp21Result16 = null;
  if (!flag) {
    const obj23 = { projectId };
    tmp21Result16 = tmp21(tmp2(tmp3[30]), obj23);
  }
  items6[8] = tmp21Result16;
  let tmp21Result17 = null;
  if (null != saveError) {
    const obj24 = { accessibilityRole: "alert", children: handleRoleSelectionChange(require("Text/Text").Text, obj25) };
    obj25 = { variant: "body-xs/normal", color: "text-feedback-critical", children: saveError };
    tmp21Result17 = tmp21(tmp16, obj24);
  }
  items6[9] = tmp21Result17;
  const obj26 = { style: tmp.content, children: items9 };
  const obj27 = { hasIcons: false, children: handleRoleSelectionChange(TableCheckboxRow3, obj28) };
  const tmp15Result3 = ensureAppInGuild(showsManageServerDefault, obj5);
  const TableRowGroup5 = tmp6(tmp3[23]).TableRowGroup;
  obj28 = { label: intl11.string(tmp2(tmp3[14]).mpjaVm), subLabel: intl12.string(tmp2(tmp3[14])["2PxChh"]), checked: hostApproval.checked, disabled: saving, onPress: handleRequireHostApprovalChange };
  TableCheckboxRow3 = tmp6(tmp3[27]).TableCheckboxRow;
  intl11 = tmp6(tmp3[13]).intl;
  intl12 = tmp6(tmp3[13]).intl;
  items9 = [handleRoleSelectionChange(TableRowGroup5, obj27), , ];
  const obj29 = { projectId };
  items9[1] = handleRoleSelectionChange(require("host_approval/ConjureHostApproval").ConjureAllowedHostsSetting, obj29);
  let tmp21Result18 = null;
  if (null != experimentalError) {
    const obj30 = { accessibilityRole: "alert", children: handleRoleSelectionChange(require("Text/Text").Text, obj31) };
    obj31 = { variant: "body-xs/normal", color: "text-feedback-critical", children: experimentalError };
    tmp21Result18 = tmp21(tmp16, obj30);
  }
  items9[2] = tmp21Result18;
  submit2 = tmp9.submit;
  const items10 = [submit, submit2];
  const obj58 = { fields: tmp15Result3, experimentalFields: ensureAppInGuild(showsManageServerDefault, obj26), canSave, saving, nameChanged, submit: callback3 };
  callback3 = obj3.useCallback(() => {
    submit2();
    return submit();
  }, items10);
  if (!canSave) {
    canSave = !flag && tmp9.hasEdit;
  }
  return obj58;
};
