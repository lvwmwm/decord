// Module ID: 20119
// Function ID: 20120
// Name: YouSettingsCoachmark
// Dependencies: [20120, 20125, 11984, 2]
// Exports: default, useYouSettingsCoachmark

// Module 20119 (YouSettingsCoachmark)
import useCoachmark from "useCoachmark" /* 11984 */;
import useConsoleConnectionCoachmark from "useConsoleConnectionCoachmark" /* 20120 */;
import useReferralProgramCoachmark from "useReferralProgramCoachmark" /* 20125 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/main_tabs_v2/native/tabs/you/YouSettingsCoachmark.tsx");

export default function YouSettingsCoachmark(buttonRef) {
  buttonRef = buttonRef.buttonRef;
  const merged = Object.assign(buttonRef, Object.assign({ buttonRef: 0 }));
  const obj = useCoachmark;
  const coachmark = obj.useCoachmark(buttonRef, merged);
  return null;
};
export function useYouSettingsCoachmark(disabled) {
  disabled = disabled.disabled;
  const obj = useConsoleConnectionCoachmark;
  let consoleConnectionCoachmark = obj.useConsoleConnectionCoachmark({ disabled });
  const obj2 = useReferralProgramCoachmark;
  if (consoleConnectionCoachmark == null) {
    consoleConnectionCoachmark = obj2.useReferralProgramCoachmark({ disabled });
  }
  if (consoleConnectionCoachmark == null) {
    consoleConnectionCoachmark = null;
  }
  return consoleConnectionCoachmark;
}
