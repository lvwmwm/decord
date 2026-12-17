// Module ID: 20838
// Function ID: 20839
// Name: ConjureServerAppsSection
// Dependencies: [19, 21, 20836, 1114, 4454, 12551, 575, 2]
// Exports: default

// Module 20838 (ConjureServerAppsSection)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 12551 */;
import GuildSettingsModalIntegrationsAppsDefault from "GuildSettingsModalIntegrationsApps" /* 20836 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/server_apps/native/ConjureServerAppsSection.tsx");

export default function ConjureServerAppsSection(arg0) {
  const merged = Object.assign(arg0);
  const intl = intl2.intl;
  return <tmp title={intl.string(_modDef4454.EPSYTs)} renderIcon={function renderIcon(application) {
    ConjureAppSheetIconDefault;
    return <tmp application={arg0} size={32} radius={nativeDefault.radii.sm} />;
  }} />;
};
