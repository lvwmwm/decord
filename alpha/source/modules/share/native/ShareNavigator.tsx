// Module ID: 15682
// Function ID: 15683
// Name: ShareNavigator
// Dependencies: [19, 21, 7436, 15683, 1114, 11792, 2]
// Exports: default

// Module 15682 (ShareNavigator)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const constants = { SHARE: "share", DESCRIPTION: "description" };
const result = size.fileFinishedImporting("modules/share/native/ShareNavigator.tsx");

export default function ShareNavigator(sharedContent) {
  sharedContent = sharedContent.sharedContent;
  const appEntryKey = sharedContent.appEntryKey;
  const onClose = sharedContent.onClose;
  let obj = sharedContent(onClose[2]);
  const items = [sharedContent, appEntryKey, onClose];
  const navigatorScreens = obj.useNavigatorScreens(() => {
    let intl;
    let obj2;
    let obj = { [closure_2_4.SHARE]: obj2 };
    const DESCRIPTION = constants.DESCRIPTION;
    obj2 = {
      fullscreen: true,
      headerShown: false,
      render(arg0, arg1) {
        let closure_0 = arg1;
        return jsx(appEntryKey(onClose[3]), {
          attachmentEditingEnabled: true,
          sharedContent,
          appEntryKey,
          onClose,
          onEditDescription(arg0) {
            return navigation.navigate(constants.DESCRIPTION, arg0);
          }
        });
      }
    };
    const obj3 = {
      title: intl.string(intl2.t["5S2AK+"]),
      render(arg0, arg1) {
        let closure_0 = arg1;
        let closure_1 = arg0;
        const obj = {
          onSave(arg0) {
            closure_1.onSave(arg0);
            navigation.goBack();
          }
        };
        const tmp = appEntryKey(onClose[5]);
        const merged = Object.assign(arg0);
        return closure_1_3(tmp, obj);
      }
    };
    intl = intl2.intl;
    obj[DESCRIPTION] = obj3;
    return obj;
  }, items);
  return jsx(sharedContent(onClose[2]).Navigator, { screens: navigatorScreens, initialRouteName: constants.SHARE, useContainer: false });
};
