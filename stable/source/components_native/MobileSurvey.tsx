// Module ID: 19942
// Function ID: 19943
// Name: MobileSurvey
// Dependencies: [19, 8027, 1071, 21, 504, 18797, 1258, 17929, 5684, 5688, 14761, 575, 5950, 1113, 2]
// Exports: default

// Module 19942 (MobileSurvey)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import useAlertStore from "useAlertStore" /* 5684 */;
import LinkingDefault from "Linking" /* 5950 */;
import CUJSurveyCardExperimentDefault from "CUJSurveyCardExperiment" /* 18797 */;
import react from "react" /* 19 */;
import SurveyStore from "SurveyStore" /* 8027 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let metroRequire;
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
const result = size.fileFinishedImporting("components_native/MobileSurvey.tsx");

export default function MobileSurvey() {
  let constants;
  let currentSurvey;
  let stateFromStores;
  let obj = stateFromStores(504);
  let items = [SurveyStore];
  stateFromStores = obj.useStateFromStores(items, () => currentSurvey.getCurrentSurvey());
  const items1 = [stateFromStores];
  const effect = react.useEffect(() => {
    let WindowLaunchIcon;
    let body;
    let combined;
    let obj8;
    if (null != combined) {
      if (true !== combined.nps) {
        if (true === combined.embedded) {
          let obj = CUJSurveyCardExperimentDefault;
        }
        let obj2 = AnalyticsUtilsDefault;
        const obj3 = { type: "survey", promotion_id: combined.id };
        obj2.track(constants.OPEN_MODAL, obj3);
        const obj4 = stateFromStores(dependencyMap[7]);
        obj4.surveySeen(combined.key);
        const _HermesInternal = HermesInternal;
        combined = "mobile-survey-" + tmp.key;
        const openAlert = stateFromStores(dependencyMap[8]).openAlert;
        const obj6 = { title: null, content: body, actions: null };
        ({ prompt: obj5.title, body } = combined);
        const tmp14 = stateFromStores(dependencyMap[8]);
        const AlertModal = stateFromStores(dependencyMap[9]).AlertModal;
        const obj7 = {
          variant: "primary",
          text: combined.cta,
          icon: closure_1_6(WindowLaunchIcon, obj8),
          iconPosition: "end",
          onPress() {
                const obj = LinkingDefault;
                obj.openURL(combined.url);
                const obj2 = stateFromStores(dependencyMap[7]);
                obj2.surveyHide(combined.key, false);
              }
        };
        const AlertActionButton = tmp8(dependencyMap[9]).AlertActionButton;
        obj8 = { size: "sm", color: nativeDefault.colors.ICON_OVERLAY_LIGHT };
        WindowLaunchIcon = tmp8(dependencyMap[10]).WindowLaunchIcon;
        const items = [closure_1_6(AlertActionButton, obj7), ];
        const tmp17 = closure_1_8;
        const tmp18 = closure_1_7;
        if (null != combined.secondary_cta) {
          let secondary_cta;
          if ("" !== combined.secondary_cta) {
            secondary_cta = tmp.secondary_cta;
          }
          const obj15 = {
            variant: "secondary",
            text: secondary_cta,
            onPress() {
                    const obj = stateFromStores(dependencyMap[7]);
                    return obj.surveyHide(combined.key, true);
                  }
          };
          const obj9 = { children: items };
          items[1] = closure_1_6(tmp24, obj15);
          obj6.actions = tmp17(tmp18, obj9);
          openAlert(combined, closure_1_6(AlertModal, obj6), undefined, { dismissable: false });
          return () => {
            const obj = useAlertStore;
            return obj.dismissAlert(combined);
          };
        }
        const intl = tmp8(dependencyMap[13]).intl;
        secondary_cta = intl.string(tmp8(dependencyMap[13]).t.f3Pet9);
      }
    }
  }, items1);
  return null;
};
