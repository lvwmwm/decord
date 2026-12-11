// Module ID: 20581
// Function ID: 20582
// Name: ConjureServerAppsSection
// Dependencies: [19, 21, 20579, 1113, 4379, 13875, 575, 2]
// Exports: default

// Module 20581 (ConjureServerAppsSection)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 13875 */;
import GuildSettingsModalIntegrationsAppsDefault from "GuildSettingsModalIntegrationsApps" /* 20579 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/server_apps/native/ConjureServerAppsSection.tsx");

export default function ConjureServerAppsSection(arg0) {
  const merged = Object.assign(arg0);
  const intl = intl2.intl;
  return <tmp title={intl.string(_modDef4379.EPSYTs)} renderIcon={function renderIcon(application) {
    ConjureAppSheetIconDefault;
    return <tmp application={arg0} size={32} radius={nativeDefault.radii.sm} />;
  }} />;
};
