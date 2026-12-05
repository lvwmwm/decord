// Module ID: 20409
// Function ID: 20410
// Name: ConjureServerAppsSection
// Dependencies: [19, 21, 20407, 1113, 4338, 13757, 575, 2]
// Exports: default

// Module 20409 (ConjureServerAppsSection)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 13757 */;
import GuildSettingsModalIntegrationsAppsDefault from "GuildSettingsModalIntegrationsApps" /* 20407 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/server_apps/native/ConjureServerAppsSection.tsx");

export default function ConjureServerAppsSection(arg0) {
  const merged = Object.assign(arg0);
  const intl = intl2.intl;
  return <tmp title={intl.string(_modDef4338.EPSYTs)} renderIcon={function renderIcon(application) {
    ConjureAppSheetIconDefault;
    return <tmp application={arg0} size={32} radius={nativeDefault.radii.sm} />;
  }} />;
};
