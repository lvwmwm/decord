// Module ID: 19788
// Function ID: 19789
// Name: snowballStemmer
// Dependencies: [19789, 2]
// Exports: snowballStem

// Module 19788 (snowballStemmer)
import stem from "stem" /* 19789 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
