// Module ID: 9038
// Function ID: 9039
// Dependencies: [9039, 9043, 9047, 9042, 9062, 9055, 9064, 9053, 9054, 9065]

// Module 9038
import nitroFetch from "nitroFetch" /* 9039 */;
import NitroRequest from "NitroRequest" /* 9042 */;
import NitroHeaders from "NitroHeaders" /* 9043 */;
import _mod9047 from "module_9047" /* 9047 */;
import NetworkInspector from "NetworkInspector" /* 9053 */;
import generateCurl from "generateCurl" /* 9054 */;
import hybridObject from "hybridObject" /* 9055 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9062 */;
import _mod9064 from "module_9064" /* 9064 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9065 */;

const NetworkInspector_export = NetworkInspector.NetworkInspector;
const generateCurl_export = generateCurl.generateCurl;

export const fetch = nitroFetch.nitroFetch;
export const nitroFetchOnWorklet = nitroFetch.nitroFetchOnWorklet;
export const prefetch = nitroFetch.prefetch;
export const prefetchOnAppStart = nitroFetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = nitroFetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = nitroFetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = nitroFetch.__readAutoPrefetchQueue;
export const Headers = NitroHeaders.NitroHeaders;
export const Response = _mod9047.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9064.registerTokenRefresh;
export const clearTokenRefresh = _mod9064.clearTokenRefresh;
export const callRefreshEndpoint = _mod9064.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9064.getStoredTokenRefreshConfig;
export const getNestedField = _mod9064.getNestedField;
export const applyTemplate = _mod9064.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
