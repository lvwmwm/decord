// Module ID: 6813
// Function ID: 6814
// Name: MemberVerificationAlertPending
// Dependencies: [19, 21, 6804, 6814, 6815, 1114, 5937, 2]
// Exports: default

// Module 6813 (MemberVerificationAlertPending)
import MemberVerificationAlertActionCreators from "MemberVerificationAlertActionCreators" /* 6804 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: metroRequire } = Fragment);
let result = size.fileFinishedImporting("modules/guild_member_verification/native/components/alerts/MemberVerificationAlertPending.tsx");

export default function MemberVerificationAlertPending(guildId) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items1;
  let obj2;
  guildId = guildId.guildId;
  const onClose = guildId.onClose;
  const merged = Object.assign(guildId, Object.assign({ guildId: 0, onClose: 0 }));
  const items = [guildId, onClose];
  const callback = react.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
    const obj = MemberVerificationAlertActionCreators;
    const obj2 = { guildId };
    const result = obj.openMemberVerificationCancelPendingAlert(obj2);
  }, items);
  let obj = { icon: guildId(6815).ClipboardListIcon, header: intl.string(guildId(1114).t.zhfXbs), subtitle: intl2.string(guildId(1114).t["SRM/e/"]), buttons: closure_6(closure_5, obj2) };
  const tmp3 = onClose(6814);
  const merged1 = Object.assign(merged);
  intl = guildId(1114).intl;
  intl2 = guildId(1114).intl;
  obj2 = { children: items1 };
  const obj3 = { variant: "secondary", text: intl3.string(guildId(1114).t.f293OM), onPress: onClose };
  const Button = guildId(5937).Button;
  intl3 = guildId(1114).intl;
  items1 = [closure_4(Button, obj3), ];
  const obj4 = { text: intl4.string(guildId(1114).t.mqtdmQ), variant: "destructive", onPress: callback };
  const Button2 = guildId(5937).Button;
  intl4 = guildId(1114).intl;
  items1[1] = closure_4(Button2, obj4);
  return closure_4(tmp3, obj);
};
