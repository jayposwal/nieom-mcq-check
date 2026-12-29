# NIEOM MCQ Check

**[Download the offline checker](https://github.com/jayposwal/nieom-mcq-check/raw/refs/heads/main/NIEOM-MCQ-Check.html)** · [Share feedback on GitHub](https://github.com/jayposwal/nieom-mcq-check/issues/new?template=feedback.md)

ऊपर दिए गए लिंक से HTML फ़ाइल डाउनलोड करके ब्राउज़र में खोलें। “नमूना देखें” चुनें या हेडर सहित अपने प्रश्न पेस्ट करें। फ़ीडबैक सार्वजनिक होगा। केवल काल्पनिक उदाहरण दें।

Download the project ZIP from **Code → Download ZIP** and unzip it. Open **index.html** with **checker.js** in the same folder.

Offline Hindi and English checker for four-choice question banks. Choose “नमूना देखें” or “Try sample”. No server, analytics, external fonts or API keys.

Excel या Google Sheets से हेडर सहित छह कॉलम पेस्ट करें या UTF-8 CSV/TSV चुनें। प्रश्न और उत्तर के लिए हिंदी हेडर भी स्वीकार हैं। नमूने में जानबूझकर गलतियाँ रखी हैं।

## हिंदी उदाहरण

    प्रश्न,क,ख,ग,घ,उत्तर
    दो और दो कितने हैं?,2,3,4,5,ग
    दो और दो कितने हैं?,2,3,4,5,ख

दूसरी बार उसी प्रश्न का उत्तर बदल गया है। तीसरी पंक्ति पर दो संकेत मिलेंगे। प्रश्न दोबारा आया है और उत्तर भी अलग है।

## English example

    Question,A,B,C,D,Answer
    How many sides does a square have?,2,3,4,5,C

In the six-row sample, four questions are flagged. The second Jaipur question has a conflicting answer, one row contains both 4 and ४, one key selects a blank choice, and one key is outside A–D.

Keys accept A–D, a–d, क–घ, 1–4 and १–४, including (ग) or (B). Use the four option headers A,B,C,D or क,ख,ग,घ or 1,2,3,4 in order. Duplicate checks normalize case, spacing, Devanagari numerals and final question punctuation. Conflicts compare the selected answer text, including when options are reordered. Line numbers refer to the first physical line of each record. Review possible matches manually, especially mathematical case and repeated questions with different contexts. This tool does not verify subject knowledge.

## Development

Use Node.js 18+ to run node test.js in this directory. Run `node build.js` after editing the app to regenerate the single-file version. There are no dependencies. To reuse the validator, call require('./checker.js').check(csvText) to get total, flagged and issues. Parse errors throw an Error. Each issue has a line, code and detail.

## Contributing

Reproduce a problem with synthetic data and describe the expected result. Include a regression test when changing the parser. Useful contributions include accessibility fixes, multilingual key formats and spreadsheet edge cases. Do not submit private student details, course materials or account credentials.

## License

[MIT](LICENSE). Keep the license and copyright notice with redistributed copies. Input files remain on your device and are not included in this release.
