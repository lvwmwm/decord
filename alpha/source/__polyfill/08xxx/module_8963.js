// Module ID: 8963
// Function ID: 8964
// Dependencies: [8953, 5278, 8949, 8964]

// Module 8963
import normalizeColor from "normalizeColor" /* 8949 */;
import _mod8953 from "module_8953" /* 8953 */;
import _mod8964 from "module_8964" /* 8964 */;
import "module_5278";
import module_5278_mod from "module_5278" /* 5278 */;

let items1;
let module_5278;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5278.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5278.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5278.bool, spellCheck: module_5278.bool, autoFocus: module_5278.bool, allowFontScaling: module_5278.bool, maxFontSizeMultiplier: module_5278.number, editable: module_5278.bool, keyboardType: module_5278.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5278.oneOf(["default", "light", "dark"]), returnKeyType: module_5278.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5278.string, maxLength: module_5278.number, numberOfLines: module_5278.number, disableFullscreenUI: module_5278.bool, enablesReturnKeyAutomatically: module_5278.bool, multiline: module_5278.bool, textBreakStrategy: module_5278.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5278.func, onFocus: module_5278.func, onChange: module_5278.func, onChangeText: module_5278.func, onContentSizeChange: module_5278.func, onTextInput: module_5278.func, onEndEditing: module_5278.func, onSelectionChange: module_5278.func, onSubmitEditing: module_5278.func, onKeyPress: module_5278.func, onLayout: module_5278.func, onScroll: module_5278.func, placeholder: module_5278.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5278.bool, secureTextEntry: module_5278.bool, selectionColor: normalizeColor, selection: module_5278.shape(obj2), value: module_5278.string, defaultValue: module_5278.string, clearButtonMode: module_5278.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5278.bool, selectTextOnFocus: module_5278.bool, blurOnSubmit: module_5278.bool, style: _mod8964.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5278.string, inlineImagePadding: module_5278.number, rejectResponderTermination: module_5278.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5278.bool, contextMenuHidden: module_5278.bool, inputAccessoryViewID: module_5278.string, textContentType: module_5278.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5278.bool };
const module_8953 = Object.assign(_mod8953);
module_5278 = module_5278_mod;
obj2 = { start: module_5278.number.isRequired, end: module_5278.number };
module_5278 = module_5278_mod;
oneOfType = module_5278.oneOfType;
module_5278 = module_5278_mod;
items1 = [module_5278.oneOf(items), ];
module_5278 = module_5278_mod;
const arrayOf = module_5278.arrayOf;
module_5278 = module_5278_mod;
items1[1] = arrayOf(module_5278.oneOf(items));
module_5278 = module_5278_mod;

export default obj;
