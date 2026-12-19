// Module ID: 16909
// Function ID: 16910
// Name: useProfileEditorExitHandling
// Dependencies: [5, 32, 19, 10527, 10520, 7423, 10917, 5445, 1509, 1508, 5666, 5679, 15059, 2]
// Exports: default

// Module 16909 (useProfileEditorExitHandling)
import UserSettingsAccountActionCreators from "UserSettingsAccountActionCreators" /* 7423 */;
import MainTabsConstants from "MainTabsConstants" /* 10520 */;
import WidgetActionCreatorsDefault from "WidgetActionCreators" /* 10917 */;
import maybeShowUnsavedChangesAlertDefault from "maybeShowUnsavedChangesAlert" /* 15059 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10527 */;
import size from "module_2" /* 2 */;

function discardPendingChanges() {
  const obj = UserSettingsAccountActionCreators;
  obj.resetAllPending();
  const obj2 = WidgetActionCreatorsDefault;
  obj2.clearPendingWidgets();
}
const RootNavigatorScreen = MainTabsConstants.RootNavigatorScreen;
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/useProfileEditorExitHandling.tsx");

export default function useProfileEditorExitHandling(hasUnsavedChanges) {
  let isSubmitting;
  let shouldBlockExit;
  hasUnsavedChanges = hasUnsavedChanges.hasUnsavedChanges;
  ({ isSubmitting, shouldBlockExit } = hasUnsavedChanges);
  const getReturnSection = hasUnsavedChanges.getReturnSection;
  let first;
  let onSave;
  let obj = hasUnsavedChanges(getReturnSection[9]);
  const nativeStackNavigation = obj.useNativeStackNavigation();
  let obj2 = first;
  let tmp2 = nativeStackNavigation(first.useState(false), 2);
  first = tmp2[0];
  let closure_6 = tmp2[1];
  const effect = first.useEffect(() => () => {
    const obj = hasUnsavedChanges(getReturnSection[5]);
    const result = obj.resetAndCloseUserProfileForm();
    closure_1_6.resetState();
    const obj2 = shouldBlockExit(getReturnSection[6]);
    obj2.clearPendingWidgets();
  }, []);
  const items = [onSave];
  onSave = first.useCallback(onSave(function*() {
    let c2;
    let c3;
    let closure_1;
    const value = yield onSave();
    if (true === value) {
      const obj = value(getReturnSection[10]);
      obj.fireSurveyAction(value(getReturnSection[11]).SurveyActionTypes.PROFILE_SAVED);
    }
    return value;
  }), items);
  const items1 = [onSave, getReturnSection];
  const callback1 = first.useCallback(onSave(function*() {
    let c2;
    function selectYouScreenTab(initialTab) {
      let constants;
      const obj = closure_1_0(closure_1_2[7]);
      const rootNavigationRef = obj.getRootNavigationRef();
      const tmp = closure_1_0;
      const tmp2 = closure_1_2;
      if (null != rootNavigationRef) {
        if (rootNavigationRef.isReady()) {
          const routes = rootNavigationRef.getRootState().routes;
          const found = routes.find((name) => name.name === constants.YOU);
          if (null != found) {
            const dispatch = rootNavigationRef.dispatch;
            const obj2 = { source: found.key };
            const CommonActions = tmp(tmp2[8]).CommonActions;
            const obj3 = { initialTab };
            const merged = Object.assign(CommonActions.setParams(obj3));
            dispatch(obj2);
          }
        }
      }
    }
    let closure_0 = getReturnSection();
    yield callback();
    const value = arg1;
    const tmp7 = true === value && null != closure_0;
    if (tmp7) {
      selectYouScreenTab(closure_0);
    }
    return value;
  }), items1);
  const items2 = [callback1];
  const items3 = [hasUnsavedChanges, onSave];
  const saveAndClose = first.useCallback(onSave(function*() {
    let c2;
    let c3;
    let closure_1;
    const value = yield callback1();
    if (false !== value) {
      closure_129_6(true);
    }
    return value;
  }), items2);
  const guardUnsavedChanges = first.useCallback((onContinue) => {
    const obj = { hasUnsavedChanges, onReset: discardPendingChanges, onContinue, onSave };
    maybeShowUnsavedChangesAlertDefault(obj);
  }, items3);
  const usePreventRemove = hasUnsavedChanges(getReturnSection[8]).usePreventRemove;
  const tmp9 = hasUnsavedChanges(getReturnSection[8]);
  if (hasUnsavedChanges) {
    let tmp10 = !isSubmitting;
    if (isSubmitting) {
      tmp10 = shouldBlockExit;
    }
    hasUnsavedChanges = tmp10;
  }
  if (hasUnsavedChanges) {
    hasUnsavedChanges = !first;
  }
  const preventRemove = usePreventRemove(hasUnsavedChanges, (data) => {
    const action = data.data.action;
    const tmp = shouldBlockExit;
    if (!tmp) {
      const obj = {
        hasUnsavedChanges: action,
        onReset: callback1,
        onContinue() {
            return nativeStackNavigation.dispatch(action);
          },
        onSave: callback1
      };
      shouldBlockExit(getReturnSection[12])(obj);
    }
  });
  const items4 = [first, nativeStackNavigation];
  const effect1 = obj2.useEffect(() => {
    const tmp = first;
    if (tmp) {
      nativeStackNavigation.goBack();
    }
  }, items4);
  return { saveAndClose, guardUnsavedChanges };
};
