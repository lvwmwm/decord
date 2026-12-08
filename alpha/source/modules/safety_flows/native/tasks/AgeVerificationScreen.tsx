// Module ID: 20886
// Function ID: 20887
// Name: AgeVerificationScreen
// Dependencies: [19, 17, 1389, 1071, 21, 5189, 1271, 20879, 504, 12474, 20874, 2122, 5847, 20882, 7990, 1113, 3240, 3564, 7979, 2194, 15443, 5859, 5711, 12476, 2]
// Exports: default

// Module 20886 (AgeVerificationScreen)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import Server from "Server" /* 2122 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5847 */;
import types from "types" /* 20874 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

const Pressable = react_native.Pressable;
const HelpdeskArticles = Constants.HelpdeskArticles;
const jsx = Fragment.jsx;
let closure_8 = createStyles.createStyles({ helpLink: { textAlign: "center" } });
let result = size.fileFinishedImporting("modules/safety_flows/native/tasks/AgeVerificationScreen.tsx");

export default function AgeVerificationScreen() {
  let ageVerificationMethods;
  let constants;
  let currentUser;
  let intl3;
  let loading;
  let stateFromStores;
  const memo = react.useMemo(() => {
    const obj = memo(stateFromStores[6]);
    return obj.v4();
  }, []);
  let tmp2 = closure_8();
  let obj = memo(stateFromStores[7]);
  const onTaskComplete = obj.useOnTaskComplete();
  const items = [UserStore];
  const obj2 = memo(stateFromStores[8]);
  stateFromStores = obj2.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj3 = {
    onClose() {
      const obj = { type: types.TaskInputType.Empty };
      return onTaskComplete(obj);
    }
  };
  const items1 = [onTaskComplete, stateFromStores];
  ({ loading, ageVerificationMethods } = onTaskComplete(stateFromStores[9])(obj3));
  const tmp5 = onTaskComplete(stateFromStores[9])(obj3);
  const effect = react.useEffect(() => {
    let prop;
    if (stateFromStores != null) {
      prop = stateFromStores.ageVerificationStatus;
    }
    if (prop !== Server.AgeVerificationStatusUkAndAusOnly.UNVERIFIED) {
      const obj = { type: types.TaskInputType.Empty };
      onTaskComplete(obj);
    }
  }, items1);
  const items2 = [memo];
  const effect1 = react.useEffect(() => {
    const trackAgeVerificationModalViewed = AgeVerificationAnalyticsUtils.trackAgeVerificationModalViewed;
    AgeVerificationAnalyticsUtils;
    const result = trackAgeVerificationModalViewed(memo, AgeVerificationAnalyticsUtils.AgeVerificationModalVersion.EXPRESSIVE_PRIMARY, AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.SAFETY_FLOWS);
  }, items2);
  onTaskComplete(stateFromStores[13]);
  const intl = memo(stateFromStores[15]).intl;
  const intl2 = memo(stateFromStores[15]).intl;
  const obj5 = {
    handleOnHelpUrlHook() {
      const openUrl = onTaskComplete(stateFromStores[18]).openUrl;
      onTaskComplete(stateFromStores[18]);
      const obj = onTaskComplete(stateFromStores[19]);
      openUrl(obj.getArticleURL(constants.AGE_VERIFICATION_LEARN_MORE));
    }
  };
  const ModalDisclaimer = memo(stateFromStores[20]).ModalDisclaimer;
  ({ variant: "body-sm/medium", color: "text-link", style: tmp2.helpLink, children: intl3.string(memo(stateFromStores[15]).t["2jxGer"]) });
  const Text = memo(stateFromStores[22]).Text;
  intl3 = memo(stateFromStores[15]).intl;
  return <tmp8 ImageComponent={null} title={intl.string(onTaskComplete(stateFromStores[16])["dSkE/A"])} subtitle={intl2.format(onTaskComplete(stateFromStores[17]).RpMIT0, obj5)} footer={null} submitting={loading}>{null}</tmp8>;
};
