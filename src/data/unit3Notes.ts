import { SyllabusUnit } from '../types/notes';

export const unit3Data: SyllabusUnit = {
  id: 'unit3',
  unitLabel: 'Unit 03',
  titleHi: 'कंप्यूटर मूल बातें, MS Word, MS Excel एवं ओपन सोर्स ऐप्स',
  titleEn: 'Computer Basics, MS Office & Open Source Apps',
  subtitle:
    'डिजिटल कंप्यूटर ब्लॉक आरेख, वर्गीकरण, मेमोरी प्रणाली, सॉफ्टवेयर, MS Word के संपूर्ण टूल्स, MS Excel सूत्र/रेफरेंसिंग/चार्ट/मैक्रोज़ तथा LibreOffice, OpenOffice व Google Docs।',
  heroImage: '/src/assets/images/unit3_computer_architecture_1795874563054.jpg',
  heroImageAlt: 'सीपीयू, मेमोरी स्टिक्स, स्प्रेडशीट चार्ट और डॉक्यूमेंट ग्रिड का तकनीकी शैक्षिक चित्र',
  topics: [
    {
      id: 'u3-computer-basics',
      number: '3.1',
      titleHi: 'कंप्यूटर की मूल बातें एवं ब्लॉक आरेख',
      titleEn: 'Computer Basics, Block Diagram & Classification',
      summary:
        'कंप्यूटर एक इलेक्ट्रॉनिक उपकरण है जो कच्चा डेटा (Input) लेकर, निर्देशों के अनुसार प्रोसेसिंग (CPU) करता है और सार्थक सूचना (Output) देता है तथा डेटा को स्टोर करता है।',
      diagram: 'computer-block',
      keyPoints: [
        'IPO चक्र (Input → Process → Output): कंप्यूटर की मूल कार्यप्रणाली।',
        'CPU (Central Processing Unit) के 3 भाग: (1) ALU (गणितीय व तार्किक गणना), (2) CU / Control Unit (समस्त कार्यों का समन्वय व नियंत्रण), (3) Registers (सबसे तेज़ अस्थायी मेमोरी)।',
        'कंप्यूटर का वर्गीकरण: (A) कार्य के आधार पर: Analog, Digital, Hybrid; (B) आकार व क्षमता के आधार पर: Micro, Mini, Mainframe, Supercomputer।',
        'भारत का पहला सुपरकंप्यूटर: PARAM 8000 (C-DAC द्वारा निर्मित)।',
      ],
      subSections: [
        {
          heading: '1. डिजिटल कंप्यूटर का ब्लॉक आरेख (Block Diagram of Digital Computer)',
          content: [
            'जॉन वॉन न्यूमैन (John von Neumann) आर्किटेक्चर पर आधारित डिजिटल कंप्यूटर में मुख्यतः चार इकाइयाँ होती हैं: इनपुट यूनिट, सेंट्रल प्रोसेसिंग यूनिट (CPU), मेमोरी यूनिट और आउटपुट यूनिट।',
          ],
          bulletPoints: [
            'Input Unit (इनपुट इकाई): यूज़र से डेटा व निर्देश लेकर बाइनरी (0 और 1) में बदलती है। उदाहरण: Keyboard, Mouse, Scanner, MICR, OCR, Barcode Reader।',
            'CPU (कंप्यूटर का मस्तिष्क): इसके भीतर ALU (+, -, ×, ÷ व <, >, = तुलना करता है) तथा Control Unit (डेटा के प्रवाह को निर्देशित करता है) कार्य करते हैं।',
            'Memory Unit: प्रोसेसिंग से पहले, दौरान और बाद में डेटा व प्रोग्राम सहेजती है।',
            'Output Unit (आउटपुट इकाई): बाइनरी परिणाम को मानव-पठनीय रूप में बदलती है। उदाहरण: Monitor (Soft Copy), Printer (Hard Copy), Speaker, Plotter।',
          ],
        },
        {
          heading: '2. कंप्यूटर का वर्गीकरण (Classification of Computers)',
          content: [
            'तकनीक, आकार और उद्देश्य के आधार पर कंप्यूटर को निम्न श्रेणियों में बाँटा गया है:',
          ],
          table: {
            headers: ['वर्गीकरण आधार', 'प्रकार', 'विशेषता एवं उदाहरण'],
            rows: [
              ['तकनीक (कार्यप्रणाली)', 'Analog, Digital, Hybrid', 'Analog (मापन-ताप/दाब), Digital (0 व 1 बाइनरी-PC), Hybrid (दोनों-अस्पताल ECG/पेट्रोल पंप)'],
              ['आकार व शक्ति', 'Microcomputer', 'सबसे छोटा व व्यक्तिगत (Desktop, Laptop, Tablet, Smartphone)'],
              ['आकार व शक्ति', 'Minicomputer', 'मध्यम आकार, एक साथ दर्जनों यूज़र (बैंक शाखा, छोटे सर्वर)'],
              ['आकार व शक्ति', 'Mainframe Computer', 'अत्यधिक बड़ी डेटा प्रोसेसिंग (रेलवे आरक्षण, बीमा कंपनियाँ, सैकड़ों यूज़र)'],
              ['आकार व शक्ति', 'Supercomputer', 'विश्व के सबसे तेज़ (FLOPS में मापा जाता है) — मौसम पूर्वानुमान, अंतरिक्ष शोध (PARAM, Frontier)'],
            ],
          },
        },
      ],
      examTips: [
        'ALU केवल अंकगणितीय (+, -, ×, ÷) और तार्किक (AND, OR, NOT, <, >) कार्य करता है; Control Unit कोई गणना नहीं करता, केवल नियंत्रण करता है।',
        'सुपरकंप्यूटर की गति FLOPS (Floating Point Operations Per Second) में मापी जाती है।',
      ],
    },
    {
      id: 'u3-memory-software',
      number: '3.2',
      titleHi: 'मेमोरी प्रणाली एवं कंप्यूटर सॉफ्टवेयर',
      titleEn: 'Memory System (Primary, Auxiliary, Cache) & Software',
      summary:
        'मेमोरी पदानुक्रम (Memory Hierarchy), प्राथमिक (RAM/ROM), द्वितीयक/सहायक (HDD/SSD), कैश मेमोरी (L1/L2/L3) तथा सिस्टम व एप्लिकेशन सॉफ्टवेयर का विस्तृत अध्ययन।',
      diagram: 'memory-hierarchy',
      keyPoints: [
        'Primary Storage (प्राथमिक मेमोरी): CPU से सीधे जुड़ी होती है — RAM (अस्थायी/Volatile: SRAM, DRAM) और ROM (स्थायी/Non-Volatile: PROM, EPROM, EEPROM)।',
        'Cache Memory (कैश मेमोरी): CPU और RAM के बीच स्थित अत्यधिक तेज़ SRAM मेमोरी जो बार-बार उपयोग होने वाले डेटा को रखकर प्रोसेसिंग गति बढ़ाती है।',
        'Auxiliary / Secondary Memory (सहायक मेमोरी): स्थायी भंडारण जैसे Hard Disk (HDD), Solid State Drive (SSD), CD/DVD, Blu-ray, Pen Drive।',
        'Computer Software: System Software (OS, Compiler, Device Drivers) और Application Software (MS Word, Tally, Browser)।',
      ],
      subSections: [
        {
          heading: '1. मेमोरी के प्रकार व अंतर (Primary vs Auxiliary vs Cache)',
          content: [
            'कंप्यूटर में मेमोरी को गति, कीमत और संग्रहण क्षमता के अनुसार पदानुक्रम में व्यवस्थित किया जाता है:',
          ],
          table: {
            headers: ['मेमोरी प्रकार', 'प्रकृति (Volatile / Non-Volatile)', 'मुख्य बिंदु व उदाहरण'],
            rows: [
              ['Registers (रजिस्टर)', 'Volatile (सबसे तेज़)', 'CPU के अंदर स्थित, कुछ बाइट्स क्षमता, तुरंत प्रोसेसिंग'],
              ['Cache Memory (L1, L2, L3)', 'Volatile (अत्यंत तेज़)', 'SRAM तकनीक; CPU व RAM के बीच गति का अंतर (Bottleneck) मिटाती है'],
              ['RAM (Random Access Memory)', 'Volatile (बिजली जाने पर डेटा नष्ट)', 'Read/Write दोनों; SRAM (महंगी, कैश में) व DRAM (सस्ती, मुख्य मेमोरी में)'],
              ['ROM (Read Only Memory)', 'Non-Volatile (स्थायी)', 'बूटिंग के समय BIOS रखती है; प्रकार: PROM, EPROM (UV किरणों से साफ), EEPROM (बिजली से साफ)'],
              ['Auxiliary / Secondary', 'Non-Volatile (बड़ी क्षमता)', 'HDD (चुंबकीय डिस्क), SSD (फ्लैश चिप-तेज़), CD (700MB), DVD (4.7GB), Pen Drive'],
            ],
          },
          shortcutFormula: 'मेमोरी इकाइयाँ: 1 Nibble = 4 Bits | 1 Byte = 8 Bits | 1 KB = 1024 Bytes | 1 MB = 1024 KB | 1 GB = 1024 MB | 1 TB = 1024 GB',
        },
        {
          heading: '2. कंप्यूटर सॉफ्टवेयर (System Software vs Application Software)',
          content: [
            'हार्डवेयर को चलाने और यूज़र के कार्य पूरे करने के लिए प्रोग्रामों के समूह को सॉफ्टवेयर कहते हैं:',
          ],
          table: {
            headers: ['श्रेणी', 'उद्देश्य', 'प्रमुख उदाहरण'],
            rows: [
              ['System Software (सिस्टम सॉफ्टवेयर)', 'हार्डवेयर को नियंत्रित करना व एप्लिकेशन को प्लेटफॉर्म देना', 'Operating System (Windows, Linux, macOS, Android), Device Drivers, Language Translators (Compiler, Interpreter, Assembler)'],
              ['Utility Software (यूटिलिटी)', 'सिस्टम का रखरखाव व सुरक्षा', 'Antivirus, Disk Cleanup, Disk Defragmenter, WinRAR/Backup Tools'],
              ['Application Software (एप्लिकेशन)', 'यूज़र के विशिष्ट कार्य पूरे करना', 'MS Word, MS Excel, PowerPoint, Photoshop, Tally, Web Browsers'],
            ],
          },
        },
      ],
      examTips: [
        'BIOS (Basic Input Output System) हमेशा ROM चिप में स्थायी रूप से संग्रहीत रहता है।',
        'Compiler पूरे प्रोग्राम को एक साथ मशीन भाषा में बदलता है, जबकि Interpreter लाइन-दर-लाइन (Line-by-Line) अनुवाद करता है।',
      ],
    },
    {
      id: 'u3-ms-word',
      number: '3.3',
      titleHi: 'MS Word की मूल बातें (संपूर्ण टूल्स)',
      titleEn: 'MS Word Basics: Screen, Formatting, Mail Merge & Printing',
      summary:
        'Microsoft Word एक लोकप्रिय वर्ड प्रोसेसिंग सॉफ्टवेयर (.docx एक्सटेंशन) है जिसका उपयोग पत्र, रिज्यूमे, रिपोर्ट और दस्तावेज़ बनाने, संपादित करने, सजाने और प्रिंट करने में होता है।',
      diagram: 'ms-word-merge',
      keyPoints: [
        'Word Screen के भाग: Title Bar, Quick Access Toolbar, Ribbon (Tabs & Groups), Ruler, Document Area, Scroll Bars, Status Bar (Page/Word count व Zoom 10%–500%)।',
        'Document Handling: New (Ctrl+N), Open (Ctrl+O), Save (Ctrl+S), Save As (F12), Print (Ctrl+P)।',
        'Find & Replace: खोजना (Ctrl+F), खोजना व बदलना (Ctrl+H), Go To (Ctrl+G)।',
        'Mail Merge: एक ही पत्र (Main Document) को डेटाबेस (Data Source) के सैकड़ों लोगों के नाम-पते के साथ एक साथ तैयार करना।',
      ],
      subSections: [
        {
          heading: '1. Word Screen, दस्तावेज़ निर्माण, टाइपिंग, संशोधन एवं Find-Replace',
          content: [
            'MS Word खोलने पर ऊपर Title Bar (फ़ाइल का नाम, डिफ़ॉल्ट "Document1"), उसके नीचे Ribbon (Home, Insert, Design, Layout, References, Mailings, Review, View टैब्स) और नीचे Status Bar दिखता है।',
          ],
          bulletPoints: [
            'Typing & Revising: कर्सर (Insertion Point) से टाइप होता है। Backspace बाईं ओर और Delete दाईं ओर का अक्षर मिटाता है। Undo (Ctrl+Z) पिछली क्रिया रद्द करता है और Redo (Ctrl+Y) दोहराता है। Cut (Ctrl+X), Copy (Ctrl+C), Paste (Ctrl+V)।',
            'Finding & Replacing: Ctrl+F से Navigation Pane खुलता है जिससे कोई शब्द खोजा जा सकता है। Ctrl+H से Find & Replace डायलॉग बॉक्स खुलता है, जहाँ एक साथ पूरे दस्तावेज़ में शब्द बदला जा सकता है (Replace All)।',
            'Editing & Proofing Tools (Review Tab): Spelling & Grammar Check (F7 कुंजी — लाल टेढ़ी रेखा Spelling error, नीली/हरी रेखा Grammar error), Thesaurus (Shift+F7 — पर्यायवाची शब्द), Word Count (कुल शब्द, अक्षर व पैराग्राफ गिनना), Track Changes।',
          ],
        },
        {
          heading: '2. टेक्स्ट व पैराग्राफ फॉर्मेटिंग, टेम्पलेट्स, पेज सेटअप और टेबल्स',
          content: [
            'दस्तावेज़ को आकर्षक और पढ़ने योग्य बनाने के लिए कैरेक्टर व पैराग्राफ फॉर्मेटिंग का उपयोग होता है:',
          ],
          table: {
            headers: ['फ़ीचर श्रेणी', 'मुख्य विकल्प व कार्य', 'महत्वपूर्ण शॉर्टकट'],
            rows: [
              ['Character Formatting (Font Group)', 'Font Face, Size (8-72 dropdown, कुल 1-1638), Bold, Italic, Underline, Subscript (H₂O), Superscript (x²), Change Case (Shift+F3)', 'Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+= (Sub), Ctrl+Shift++ (Super)'],
              ['Paragraph Formatting', 'Alignment (Left, Center, Right, Justify), Line Spacing (1.0, 1.15, 1.5, 2.0), Indentation, Bullets & Numbering, Borders', 'Ctrl+L (Left), Ctrl+E (Center), Ctrl+R (Right), Ctrl+J (Justify)'],
              ['Document Templates (.dotx)', 'पहले से बने प्रोफेशनल ढाँचे (Resume, Letter, Brochure) जिनसे तेजी से नया डॉक्यूमेंट बनता है', 'File → New → Templates'],
              ['Page Setup (Layout Tab)', 'Margins (Normal, Narrow, Moderate), Orientation (Portrait/Landscape), Paper Size (A4, Letter), Columns (अखबार जैसे कॉलम)', 'Layout → Page Setup'],
              ['Tables (Insert Tab)', 'Rows और Columns का ग्रिड बनाना, Merge Cells (सेल जोड़ना), Split Cells (तोड़ना), Table Styles', 'Insert → Table'],
            ],
          },
        },
        {
          heading: '3. Mail Merge, Macros, Document Protection और Printing',
          content: [
            'ये चारों एडवांस्ड फ़ीचर कॉलेज परीक्षा में शॉर्ट-नोट्स या MCQ के रूप में अनिवार्यतः पूछे जाते हैं:',
          ],
          bulletPoints: [
            'Mail Merge (Mailings Tab): जब एक समान पत्र (जैसे इंटरव्यू कॉल लेटर या आमंत्रण) कई व्यक्तियों को अलग-अलग नाम व पते के साथ भेजना हो। इसके 3 मुख्य चरण हैं: (1) Main Document (मुख्य पत्र), (2) Data Source (Excel/Access में नाम-पते की सूची), (3) Merge Fields को जोड़कर Finish & Merge करना।',
            'Macros (View Tab → Macros): बार-बार दोहराए जाने वाले कार्यों (जैसे किसी विशेष हेडिंग स्टाइल या फॉर्मेटिंग) को रिकॉर्ड करके एक शॉर्टकट से स्वचालित (Automate) चलाना। यह VBA (Visual Basic for Applications) का उपयोग करता है।',
            'Protecting Documents (File → Info → Protect Document / Review Tab): दस्तावेज़ को अनधिकृत बदलाव या पढ़ने से बचाने के लिए "Encrypt with Password" (खोलने का पासवर्ड), "Mark as Final" (केवल पठनीय), या "Restrict Editing" लागू किया जाता है।',
            'Printing a Document (Ctrl+P): प्रिंट कमांड देने से पहले Print Preview में पेज लेआउट देखना, Printer चुनना, Copies की संख्या, Print All Pages या Custom Range (जैसे 1-5), Portrait/Landscape और Margins सेट करके Print पर क्लिक करना।',
          ],
        },
      ],
      examTips: [
        'MS Word में डिफ़ॉल्ट फ़ॉन्ट (आधुनिक संस्करणों में) Calibri (11pt) या Aptos, और डिफ़ॉल्ट पेज ओरिएंटेशन Portrait होता है।',
        'Mail Merge में Data Source के रूप में Excel शीट, Outlook Contacts या Word की नई सूची का उपयोग किया जा सकता है।',
      ],
    },
    {
      id: 'u3-ms-excel',
      number: '3.4',
      titleHi: 'MS Excel (स्प्रेडशीट के संपूर्ण सिद्धांत)',
      titleEn: 'MS Excel: Worksheet, Formulae, Cell Referencing, Charts & Macros',
      summary:
        'Microsoft Excel (.xlsx) एक इलेक्ट्रॉनिक स्प्रेडशीट प्रोग्राम है जो डेटा को पंक्तियों (Rows) और स्तंभों (Columns) में व्यवस्थित करने, जटिल गणनाएँ करने और ग्राफ बनाने के काम आता है।',
      diagram: 'excel-cell-ref',
      keyPoints: [
        'Workbook बनाम Worksheet: Workbook पूरी Excel फ़ाइल होती है जिसमें कई Worksheets (Tabs) होती हैं (डिफ़ॉल्ट Sheet1)।',
        'आकार (Excel 2007+): कुल Rows = 1,048,576 (1 से शुरू), कुल Columns = 16,384 (A से XFD तक)। Row और Column का मिलन बिंदु "Cell" (जैसे A1) कहलाता है।',
        'Formula हमेशा बराबर (=) चिह्न से शुरू होता है। सक्रिय सेल का पता Name Box में और सामग्री Formula Bar में दिखती है।',
        'Cell Referencing के 3 प्रकार: Relative (A1), Absolute ($A$1), और Mixed ($A1 या A$1)। F4 कुंजी से $ चिह्न टॉगल होता है।',
      ],
      subSections: [
        {
          heading: '1. Worksheet Basics, डेटा प्रकार (Text, Date/Time, Alphanumeric), Save व Navigation',
          content: [
            'नई वर्कशीट बनाने (Ctrl+N) के बाद पहली पंक्ति में Heading Information लिखी जाती है ताकि कॉलम स्पष्ट रहें। Excel विभिन्न डेटा प्रकारों को पहचानता है:',
          ],
          bulletPoints: [
            'Data & Text: अक्षरात्मक डेटा (जैसे नाम "Rahul") डिफ़ॉल्ट रूप से सेल के बाएँ (Left Aligned) रहता है और इस पर गणितीय जोड़-घटाव नहीं होता।',
            'Numbers, Date & Time: संख्याएँ, दिनांक (Ctrl+;) और समय (Ctrl+Shift+;) डिफ़ॉल्ट रूप से दाएँ (Right Aligned) रहते हैं ताकि गणना हो सके। Excel तारीख को सीरियल नंबर के रूप में स्टोर करता है।',
            'Alphanumeric Values: अक्षरों और अंकों का मिश्रण (जैसे "Roll101" या "BA-502")—यह Text की तरह Left Aligned रहता है।',
            'Saving, Opening & Moving Around: Ctrl+S से सेव करें, Ctrl+W से बंद करें, Ctrl+O से पुरानी फ़ाइल खोलें। नेविगेशन के लिए Arrow Keys, Tab (दाएँ सेल), Enter (नीचे सेल), Home (पंक्ति की शुरुआत), Ctrl+Home (A1 सेल पर), Ctrl+Arrow (डेटा के अंतिम छोर तक) का उपयोग होता है।',
            'Toolbars & Menus: ऊपर Quick Access Toolbar, Ribbon Tabs (Home, Insert, Page Layout, Formulas, Data, Review, View), Name Box व Formula Bar होते हैं।',
          ],
        },
        {
          heading: '2. Excel के महत्वपूर्ण Shortcuts एवं Function Keys',
          content: [
            'कंप्यूटर प्रैक्टिकल और थ्योरी परीक्षा दोनों में ये शॉर्टकट्स और फंक्शन कुंजियाँ सीधे पूछी जाती हैं:',
          ],
          table: {
            headers: ['कुंजी / शॉर्टकट', 'Excel में कार्य (Function)'],
            rows: [
              ['F2', 'चयनित सेल को संपादित (Edit) करना'],
              ['F4', 'फॉर्मूले में Cell Reference को Absolute ($A$1) / Relative (A1) में बदलना'],
              ['F11', 'चयनित डेटा से तुरंत नई शीट पर Chart बनाना'],
              ['Alt + =', 'AutoSum (स्वतः योग =SUM(...) सूत्र लगाना)'],
              ['Ctrl + ; (Semicolon)', 'वर्तमान दिनांक (Current Date) डालना'],
              ['Ctrl + Shift + ;', 'वर्तमान समय (Current Time) डालना'],
              ['Ctrl + PageUp / PageDown', 'एक से दूसरी Worksheet पर जाना'],
              ['Ctrl + Space / Shift + Space', 'पूरा Column चुनना / पूरा Row चुनना'],
            ],
          },
        },
        {
          heading: '3. Formulae, AutoSum, Copy Formula, Cell Referencing (Relative/Absolute) और Ranges',
          content: [
            'Excel की असली शक्ति उसके फॉर्मूलों और सेल रेफरेंसिंग में है। एक सेल में लिखा सूत्र Fill Handle (कोने के छोटे + चिह्न) को खींचकर नीचे/दाएँ कॉपी किया जा सकता है:',
          ],
          bulletPoints: [
            'Worksheet Ranges: लगातार सेलों के समूह को Range कहते हैं, जिसे कोलन (:) से लिखते हैं, जैसे A1:D10 (A1 से D10 तक)।',
            'AutoSum & Common Functions: =SUM(A1:A5) योग के लिए, =AVERAGE(A1:A5) औसत, =MAX() अधिकतम, =MIN() न्यूनतम, =COUNT() संख्या गिनने, और =IF(A1>=33,"Pass","Fail") तार्किक जाँच के लिए।',
            'Relative Addressing (सापेक्ष पता - A1): जब सूत्र को नीचे या दाएँ कॉपी किया जाता है, तो सेल का पता अपने आप बदल जाता है (जैसे =B2+C2 नीचे जाने पर =B3+C3 हो जाएगा)।',
            'Absolute Addressing (निरपेक्ष पता - $A$1): कॉलम और रो दोनों के आगे डॉलर ($) लगाने पर सूत्र कॉपी करने पर भी सेल का पता स्थिर (Fix) रहता है (जैसे टैक्स दर या कुल प्रतिशत निकालने में)।',
            'Mixed Addressing (मिश्रित - $A1 या A$1): केवल कॉलम या केवल रो स्थिर रहता है।',
            'Single & Multiple Workbooks / Multiple Worksheets: एक वर्कबुक के भीतर कई शीट्स को लिंक करने को 3D Reference कहते हैं (जैसे =Sheet1!A1 + Sheet2!A1)। एक साथ दो अलग-अलग Workbooks खोलकर उनके बीच भी डेटा लिंक किया जा सकता है।',
          ],
        },
        {
          heading: '4. Formatting, Preview/Printing, Graphs & Charts, Database और Macros',
          content: [
            'डेटा विश्लेषण के बाद उसे प्रस्तुत करने, छाँटने और प्रिंट करने के लिए निम्न टूल्स उपयोग किए जाते हैं:',
          ],
          table: {
            headers: ['विषय', 'मुख्य अवधारणा व कार्य'],
            rows: [
              ['Formatting of Worksheet', 'Number Format (Currency ₹, %, Decimal), Cell Borders, Fill Color, Merge & Center, Wrap Text, Conditional Formatting (शर्त के अनुसार रंग बदलना)'],
              ['Previewing & Printing', 'Print Preview (Ctrl+P), Set Print Area (केवल चुना भाग प्रिंट करना), Page Break Preview, Scale to Fit (एक पेज पर सभी कॉलम फिट करना), Print Titles (हर पेज पर हेडिंग दोहराना)'],
              ['Graphs and Charts', 'Column/Bar Chart (तुलना), Line Chart (समय के साथ ट्रेंड), Pie Chart (100% हिस्सेदारी/प्रतिशत), Scatter Chart (दो संख्यात्मक चरों का संबंध)'],
              ['Database Tools (Data Tab)', 'Excel तालिका को डेटाबेस मानकर Sorting (A-Z या छोटे-से-बड़ा क्रम), Filtering (केवल चुनिंदा रिकॉर्ड देखना), Data Validation (गलत डेटा प्रवेश रोकना), Remove Duplicates'],
              ['Creating & Using Macros', 'View/Developer Tab से बार-बार होने वाले गणना/फॉर्मेटिंग कार्य को रिकॉर्ड करना व एक बटन से चलाना (.xlsm फ़ाइल फॉर्मेट)'],
            ],
          },
        },
      ],
      examTips: [
        'यदि किसी सेल में `####` दिखे, तो इसका अर्थ है कॉलम की चौड़ाई संख्या दिखाने के लिए कम है; यदि `#DIV/0!` दिखे तो 0 से भाग दिया गया है; `#NAME?` का अर्थ सूत्र के नाम की स्पेलिंग गलत है।',
        'Pie Chart में एक बार में केवल एक ही डेटा श्रृंखला (Data Series) का प्रतिशत दिखाया जा सकता है।',
      ],
    },
    {
      id: 'u3-open-source',
      number: '3.5',
      titleHi: 'ओपन सोर्स एप्लिकेशन का परिचय',
      titleEn: 'Open Source Apps: LibreOffice, OpenOffice & Google Docs',
      summary:
        'Open Source Software वे सॉफ्टवेयर हैं जिनका सोर्स कोड सभी के लिए मुफ्त उपलब्ध होता है—इन्हें बिना लाइसेंस शुल्क के डाउनलोड, उपयोग और संशोधित किया जा सकता है।',
      keyPoints: [
        'LibreOffice: सबसे लोकप्रिय मुफ्त, ऑफलाइन और क्रॉस-प्लेटफॉर्म ऑफिस सूट (The Document Foundation द्वारा विकसित)। मुख्य भाग: Writer (.odt), Calc (.ods), Impress (.odp)।',
        'Apache OpenOffice: एक अन्य निःशुल्क ओपन सोर्स ऑफिस सूट जो .odt, .ods, .odp (OpenDocument Format) पर कार्य करता है।',
        'Google Docs (Google Workspace): क्लाउड-आधारित (Online) मुफ्त एप्लिकेशन जिसमें रियल-टाइम सहयोग (Real-time Collaboration) और ऑटो-सेव की सुविधा मिलती है (Docs, Sheets, Slides)।',
      ],
      subSections: [
        {
          heading: 'MS Office बनाम LibreOffice बनाम OpenOffice बनाम Google Docs',
          content: [
            'परीक्षा में अक्सर इन एप्लिकेशनों के समतुल्य नाम और फ़ाइल एक्सटेंशन पूछे जाते हैं:',
          ],
          table: {
            headers: ['कार्य श्रेणी', 'MS Office (Paid)', 'LibreOffice / OpenOffice (Open Source)', 'Google Workspace (Cloud)'],
            rows: [
              ['वर्ड प्रोसेसर (दस्तावेज़)', 'MS Word (.docx)', 'Writer (.odt)', 'Google Docs'],
              ['स्प्रेडशीट (गणना)', 'MS Excel (.xlsx)', 'Calc (.ods)', 'Google Sheets'],
              ['प्रेजेंटेशन (स्लाइड्स)', 'MS PowerPoint (.pptx)', 'Impress (.odp)', 'Google Slides'],
              ['डेटाबेस प्रबंधन', 'MS Access (.accdb)', 'Base (.odb)', '— (Google Forms / AppSheet)'],
              ['लागत व इंटरनेट', 'पेड लाइसेंस, ऑफलाइन/ऑनलाइन', 'पूर्णतः निःशुल्क व ऑफलाइन', 'निःशुल्क (अकाउंट), इंटरनेट आवश्यक (Offline mode संभव)'],
            ],
          },
        },
      ],
      examTips: [
        'LibreOffice और OpenOffice दोनों OpenDocument Format (ODF) का उपयोग करते हैं, जबकि MS Office OOXML (.docx, .xlsx) का उपयोग करता है।',
        'Google Docs में किया गया हर बदलाव अपने आप Google Drive में सेव (Auto-Save) होता रहता है।',
      ],
    },
  ],
};
