// Module ID: 7697
// Function ID: 7698
// Name: useRoleGradient
// Dependencies: [6733, 2]
// Exports: getFeatureCheckedRoleColorStrings, useFeatureCheckedRoleColorStrings, useFeatureCheckedRoleColorStringsForRole

// Module 7697 (useRoleGradient)
import useHasEnhancedRoleColors from "useHasEnhancedRoleColors" /* 6733 */;
import size from "module_2" /* 2 */;

const useHasEnhancedRoleColorsDefault = useHasEnhancedRoleColors;

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useRoleGradient.tsx");

export function useFeatureCheckedRoleColorStrings(arg0, arg1, primaryColor) {
  let tmp2 = null != primaryColor;
  const tmp = useHasEnhancedRoleColorsDefault(arg0, arg1);
  if (tmp2) {
    tmp2 = null != primaryColor.primaryColor;
  }
  if (tmp2) {
    tmp2 = null != primaryColor.secondaryColor;
  }
  let tmp3 = null;
  if (tmp) {
    tmp3 = null;
    if (tmp2) {
      tmp3 = primaryColor;
    }
  }
  return tmp3;
}
export function useFeatureCheckedRoleColorStringsForRole(guildId, role, colorStrings) {
  let tmp2 = null != colorStrings;
  const obj = useHasEnhancedRoleColors;
  const hasEnhancedRoleColorsForRole = obj.useHasEnhancedRoleColorsForRole(guildId, role);
  if (tmp2) {
    tmp2 = null != colorStrings.primaryColor;
  }
  if (tmp2) {
    tmp2 = null != colorStrings.secondaryColor;
  }
  let tmp3 = null;
  if (hasEnhancedRoleColorsForRole) {
    tmp3 = null;
    if (tmp2) {
      tmp3 = colorStrings;
    }
  }
  return tmp3;
}
export function getFeatureCheckedRoleColorStrings(id, role, primaryColor) {
  let tmp2 = null != primaryColor;
  const obj = useHasEnhancedRoleColors;
  const hasEnhancedRoleColorsForRole = obj.getHasEnhancedRoleColorsForRole(id, role);
  if (tmp2) {
    tmp2 = null != primaryColor.primaryColor;
  }
  if (tmp2) {
    tmp2 = null != primaryColor.secondaryColor;
  }
  let tmp3 = null;
  if (hasEnhancedRoleColorsForRole) {
    tmp3 = null;
    if (tmp2) {
      tmp3 = primaryColor;
    }
  }
  return tmp3;
}
