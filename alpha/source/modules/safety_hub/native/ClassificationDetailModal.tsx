// Module ID: 12920
// Function ID: 12921
// Name: ClassificationDetailModal
// Dependencies: [19, 21, 5299, 575, 5875, 6952, 12921, 12945, 12946, 12924, 1509, 7436, 1114, 2]
// Exports: default

// Module 12920 (ClassificationDetailModal)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import NavigatorHeader from "NavigatorHeader" /* 6952 */;
import SafetyHubActionCreatorsAll from "SafetyHubActionCreators" /* 12924 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let obj2;
const jsx = Fragment.jsx;
const constants = { CLASSIFICATION_DETAIL: "CLASSIFICATION_DETAIL" };
let obj = { headerStyle: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/safety_hub/native/ClassificationDetailModal.tsx");

export default function ClassificationDetailModal(classificationId) {
  let headerStyle;
  classificationId = classificationId.classificationId;
  const source = classificationId.source;
  let flag = classificationId.shouldRedirectToAccountStanding;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = closure_7();
  dependencyMap = tmp;
  let obj = classificationId(12946);
  const safetyHubInitialized = obj.useSafetyHubInitialized();
  const items = [safetyHubInitialized];
  const effect = safetyHubInitialized.useEffect(() => {
    const tmp = safetyHubInitialized;
    if (!tmp) {
      const obj = SafetyHubActionCreatorsAll;
      const safetyHubData = obj.getSafetyHubData();
    }
  }, items);
  let obj2 = classificationId(1509);
  const isFocused = obj2.useIsFocused();
  const items1 = [classificationId, flag, tmp, source];
  const memo = safetyHubInitialized.useMemo(() => {
    let obj3;
    let closure_0 = classificationId;
    let closure_1 = flag;
    let closure_2 = source;
    let obj = {};
    const CLASSIFICATION_DETAIL = constants.CLASSIFICATION_DETAIL;
    const obj2 = {
      headerStyle: headerStyle.headerStyle,
      headerTitle() {
        return null;
      },
      headerLeft: obj3.getHeaderCloseButton(function closeModal() {
        const arr = flag(headerStyle[4]);
        return arr.pop();
      }),
      render() {
        let obj = {
          classificationId,
          source,
          onClose() {
            const arr = closure_1(closure_2_3[4]);
            arr.pop();
            const tmp = closure_2_3;
            const tmp3 = closure_1_1;
            if (tmp3) {
              const obj = classificationId(tmp[7]);
              obj.openAccountStanding();
            }
          },
          onError() {
            const arr = closure_1_1(closure_1_3[4]);
            arr.pop();
            const obj = classificationId(closure_1_3[7]);
            obj.openAccountStanding();
          }
        };
        return closure_2_5(flag(headerStyle[6]), obj);
      }
    };
    obj[CLASSIFICATION_DETAIL] = obj2;
    obj3 = NavigatorHeader;
    return obj;
  }, items1);
  const Navigator = classificationId(7436).Navigator;
  const intl = classificationId(1114).intl;
  return <Navigator screens={memo} initialRouteName={constants.CLASSIFICATION_DETAIL} headerBackTitle={intl.string(classificationId(1114).t["13/7kX"])} />;
};
