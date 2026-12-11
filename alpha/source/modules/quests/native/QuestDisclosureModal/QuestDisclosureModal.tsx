// Module ID: 17203
// Function ID: 17204
// Name: QuestDisclosureModal
// Dependencies: [21, 7909, 7910, 17202, 1113, 5768, 5752, 6879, 17204, 7363, 2]
// Exports: default

// Module 17203 (QuestDisclosureModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import react_native from "react-native" /* 5752 */;
import useMountEffect from "useMountEffect" /* 5768 */;
import NavigatorHeader2 from "NavigatorHeader" /* 6879 */;
import Navigator2 from "Navigator" /* 7363 */;
import HeaderActionButton2 from "HeaderActionButton" /* 7909 */;
import AssetRegistryDefault from "AssetRegistry" /* 7910 */;
import QuestDisclosureModalActionCreatorsDefault from "QuestDisclosureModalActionCreators" /* 17202 */;
import QuestDisclosureModalInnerDefault from "QuestDisclosureModalInner" /* 17204 */;
import size from "module_2" /* 2 */;

function CloseButton() {
  const HeaderActionButton = HeaderActionButton2.HeaderActionButton;
  const intl = intl2.intl;
  return <HeaderActionButton source={AssetRegistryDefault} onPress={function onClose() {
    const obj = QuestDisclosureModalActionCreatorsDefault;
    return obj.hideModal();
  }} accessibilityLabel={intl.string(intl2.t.cpT0Cq)} />;
}
const jsx = Fragment.jsx;
const constants = { DISCLOSURE: "disclosure" };
const result = size.fileFinishedImporting("modules/quests/native/QuestDisclosureModal/QuestDisclosureModal.tsx");

export default function QuestDisclosureModal(arg0) {
  let adCreativeType;
  let closure_4;
  let closure_6;
  let cosponsorName;
  let gamePublisher;
  let gameTitle;
  let isTargetedDisclosure;
  let isVideoQuest;
  let ref;
  ({ adCreativeType: require, isTargetedDisclosure: importDefault, gamePublisher: dependencyMap, gameTitle: jsx, cosponsorName: closure_4, isVideoQuest: CloseButton, returnRef: closure_6 } = arg0);
  function onClose() {
    const obj = QuestDisclosureModalActionCreatorsDefault;
    return obj.hideModal();
  }
  let obj = useMountEffect;
  const unmountEffect = obj.useUnmountEffect(() => {
    const obj = react_native;
    const obj2 = { ref, delay: 100 };
    return obj.setAccessibilityFocus(obj2);
  });
  let obj2 = {
    headerLeft: CloseButton,
    headerRight: function blank() {
      return null;
    },
    headerTitle() {
      const NavigatorHeader = NavigatorHeader2.NavigatorHeader;
      const intl = intl2.intl;
      return <NavigatorHeader title={intl.string(intl2.t.GcsZKJ)} />;
    },
    render() {
      return jsx(QuestDisclosureModalInnerDefault, { adCreativeType: require, isTargetedDisclosure: importDefault, gamePublisher: dependencyMap, gameTitle: jsx, onClose, cosponsorName, isVideoQuest: CloseButton });
    }
  };
  const Navigator = Navigator2.Navigator;
  let intl = intl2.intl;
  return <Navigator screens={{ [closure_4.DISCLOSURE]: obj2 }} initialRouteName={constants.DISCLOSURE} headerBackTitle={intl.string(intl2.t["13/7kX"])} />;
};
