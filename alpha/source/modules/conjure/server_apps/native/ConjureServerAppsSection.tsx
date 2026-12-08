// Module ID: 20474
// Function ID: 20475
// Name: ConjureServerAppsSection
// Dependencies: [19, 21, 20472, 1113, 4340, 13811, 575, 2]
// Exports: default

// Module 20474 (ConjureServerAppsSection)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 13811 */;
import GuildSettingsModalIntegrationsAppsDefault from "GuildSettingsModalIntegrationsApps" /* 20472 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/server_apps/native/ConjureServerAppsSection.tsx");

export default function ConjureServerAppsSection(arg0) {
  const merged = Object.assign(arg0);
  const intl = intl2.intl;
  return <tmp title={intl.string(_modDef4340.EPSYTs)} renderIcon={function renderIcon(application) {
    ConjureAppSheetIconDefault;
    return <tmp application={arg0} size={32} radius={nativeDefault.radii.sm} />;
  }} />;
};
