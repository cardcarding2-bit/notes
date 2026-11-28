import { SyllabusUnit } from '../types/notes';

export const unit4Data: SyllabusUnit = {
  id: 'unit4',
  unitLabel: 'Unit 04',
  titleHi: 'वेब सर्फिंग, ई-मेल एवं साइबर सुरक्षा',
  titleEn: 'Web Surfing & Cyber Security',
  subtitle:
    'इंटरनेट की कार्यप्रणाली, वेब ब्राउज़िंग, ई-मेल के भाग/एड्रेस बुक/समस्या निवारण, ब्राउज़र्स (Netscape, IE, Chrome, Firefox, Tor), सर्च इंजन, सूचना प्रणाली, CIA मॉडल, फ़िशिंग, स्पैमिंग, फेक न्यूज़ और नैतिक मुद्दे।',
  heroImage: '/src/assets/images/unit4_internet_cybersecurity_1795874563661.jpg',
  heroImageAlt: 'ग्लोब नेटवर्क, ई-मेल पैकेट, ब्राउज़र और साइबर सुरक्षा शील्ड का शैक्षिक चित्र',
  topics: [
    {
      id: 'u4-internet-browsing',
      number: '4.1',
      titleHi: 'इंटरनेट की कार्यप्रणाली एवं वेब ब्राउज़िंग',
      titleEn: 'Working of Internet, Browsing, Visiting Websites & Downloading',
      summary:
        'इंटरनेट विश्वव्यापी नेटवर्कों का नेटवर्क (Network of Networks) है जो TCP/IP प्रोटोकॉल, पैकेट स्विचिंग और DNS की सहायता से कंप्यूटरों के बीच डेटा का आदान-प्रदान करता है।',
      diagram: 'internet-flow',
      keyPoints: [
        'TCP/IP प्रोटोकॉल: डेटा को छोटे-छोटे पैकेट्स (Packets) में तोड़कर गंतव्य (IP Address) तक सुरक्षित पहुँचाता है।',
        'DNS (Domain Name System): इसे इंटरनेट की "फोनबुक" कहते हैं, जो वेबसाइट के नाम (जैसे google.com) को IP एड्रेस (जैसे 142.250.190.46) में बदलता है।',
        'URL (Uniform Resource Locator): किसी वेब पेज का अनूठा पता — जैसे `https://www.example.edu/notes.pdf` (Protocol + Domain Name + Path)।',
        'HTTP बनाम HTTPS: HTTPS में SSL/TLS एन्क्रिप्शन (ताला/Padlock चिह्न) होता है, जो डेटा को सुरक्षित रखता है।',
      ],
      subSections: [
        {
          heading: '1. इंटरनेट कैसे काम करता है और वेब ब्राउज़िंग प्रक्रिया',
          content: [
            'जब आप ब्राउज़र में कोई URL टाइप करते हैं, तो यह Client-Server मॉडल पर कार्य करता है:',
          ],
          bulletPoints: [
            'चरण 1 (Client Request): यूज़र का ब्राउज़र (Client) वेब एड्रेस के लिए DNS सर्वर से IP पता पूछता है।',
            'चरण 2 (Connection & Packets): ब्राउज़र HTTP/HTTPS प्रोटोकॉल के तहत वेब सर्वर से जुड़ता है। डेटा पैकेट्स राउटर (Routers) के रास्ते आते हैं।',
            'चरण 3 (Rendering): सर्वर HTML/CSS/Image फ़ाइलें भेजता है और ब्राउज़र उन्हें स्क्रीन पर वेब पेज के रूप में दिखाता है (Browsing / Web Surfing)।',
            'वेबसाइट विज़िटिंग एवं डाउनलोडिंग (Visiting Websites & Downloading): किसी रिमोट सर्वर से फ़ाइल (PDF, सॉफ्टवेयर, मीडिया) अपने कंप्यूटर में लाना Downloading कहलाता है (डिफ़ॉल्ट Downloads फ़ोल्डर में जाती है), और अपने डिवाइस से सर्वर पर भेजना Uploading कहलाता है। ब्राउज़र गति बढ़ाने के लिए Cache (अस्थायी कॉपी) और Cookies (लॉगिन/प्राथमिकता डेटा) का उपयोग करता है।',
          ],
        },
      ],
      examTips: [
        'WWW (World Wide Web) का आविष्कार Tim Berners-Lee ने 1989 में किया था।',
        'सुरक्षित वेबसाइट डाउनलोड के लिए हमेशा URL की शुरुआत में `https://` और पैडलॉक (Lock) चिह्न अवश्य जाँचें।',
      ],
    },
    {
      id: 'u4-email',
      number: '4.2',
      titleHi: 'ई-मेल, घटक, एड्रेस बुक एवं समस्या निवारण',
      titleEn: 'E-Mail, Components, Address Book & Troubleshooting',
      summary:
        'इलेक्ट्रॉनिक मेल (E-Mail) इंटरनेट के माध्यम से डिजिटल संदेश, दस्तावेज़ और मीडिया सेकंडों में भेजने व प्राप्त करने की सबसे प्रमुख सेवा है।',
      keyPoints: [
        'ई-मेल के दो भाग (Username @ Domain): जैसे `student@college.ac.in` — `@` से पहले यूज़रनेम और बाद में होस्ट/डोमेन नाम।',
        'CC बनाम BCC: CC (Carbon Copy) में सभी प्राप्तकर्ता एक-दूसरे का ई-मेल देख सकते हैं; BCC (Blind Carbon Copy) में ई-मेल पते गुप्त रहते हैं।',
        'ई-मेल प्रोटोकॉल: भेजने के लिए SMTP (Simple Mail Transfer Protocol); प्राप्त करने के लिए POP3 (डाउनलोड कर ऑफलाइन रखता है) व IMAP (सर्वर पर सिंक रखता है)।',
        'Address Book: संपर्कों के नाम, ई-मेल पते, फोन नंबर और समूहों (Mailing Lists) को सहेजकर रखने की डिजिटल डायरी।',
      ],
      subSections: [
        {
          heading: '1. ई-मेल के मुख्य घटक (Components of E-Mail)',
          content: [
            'एक मानक ई-मेल संदेश दो मुख्य भागों—Header और Body—से मिलकर बनता है:',
          ],
          table: {
            headers: ['घटक (Component)', 'विवरण व कार्य'],
            rows: [
              ['From (प्रेषक)', 'ई-मेल भेजने वाले का पता'],
              ['To (प्राप्तकर्ता)', 'मुख्य प्राप्तकर्ता का ई-मेल पता'],
              ['CC (Carbon Copy)', 'अन्य लोग जिन्हें जानकारी के लिए कॉपी भेजी जाती है (सभी को दिखते हैं)'],
              ['BCC (Blind Carbon Copy)', 'गुप्त प्राप्तकर्ता—To और CC वाले इन्हें नहीं देख सकते'],
              ['Subject (विषय)', 'संदेश का संक्षिप्त शीर्षक (1 पंक्ति में)'],
              ['Body (संदेश भाग)', 'मुख्य पत्र या टेक्स्ट सामग्री'],
              ['Attachment (संलग्नक)', 'ई-मेल के साथ जोड़ी गई फ़ाइलें (PDF, फोटो, डॉक्यूमेंट—आमतौर पर 25 MB सीमा)'],
              ['Signature (हस्ताक्षर)', 'संदेश के अंत में स्वतः जुड़ने वाला नाम, पद व संपर्क विवरण'],
            ],
          },
        },
        {
          heading: '2. ई-मेल में समस्या निवारण (Troubleshooting in E-Mail)',
          content: [
            'ई-मेल भेजते या प्राप्त करते समय आने वाली सामान्य समस्याएँ और उनके समाधान:',
          ],
          table: {
            headers: ['सामान्य समस्या', 'संभावित कारण', 'समाधान (Troubleshooting)'],
            rows: [
              ['Bounce Back Error (ई-मेल वापस आना)', 'प्राप्तकर्ता का गलत पता, या उसका इनबॉक्स भर जाना', 'ई-मेल स्पेलिंग जाँचें; कुछ समय बाद पुनः भेजें'],
              ['Attachment Fail / Size Limit', 'फ़ाइल का आकार 25 MB से बड़ा होना या .exe जैसी असुरक्षित फ़ाइल', 'फ़ाइल Compress (ZIP) करें या Google Drive/Cloud लिंक भेजें'],
              ['जरूरी ई-मेल नहीं दिख रहा', 'फ़िल्टर या स्पैम (Spam/Junk) फ़ोल्डर में चला जाना', 'Spam, Trash और Promotions टैब जाँचें'],
              ['Send/Receive Error (Outlook/App)', 'इंटरनेट बंद होना या गलत SMTP/IMAP पोर्ट व पासवर्ड', 'इंटरनेट कनेक्शन, सर्वर पोर्ट व 2-Step App Password जाँचें'],
            ],
          },
        },
      ],
      examTips: [
        'पहला ई-मेल 1971 में Ray Tomlinson द्वारा भेजा गया था; उन्होंने ही `@` चिह्न का प्रयोग शुरू किया।',
        'प्रोफेशनल ई-मेल में कभी भी पूरी सामग्री CAPITAL LETTERS में न लिखें—इसे चिल्लाना (Shouting) माना जाता है।',
      ],
    },
    {
      id: 'u4-browsers-search',
      number: '4.3',
      titleHi: 'वेब ब्राउज़र एवं सर्च इंजन',
      titleEn: 'Browsers (Netscape, IE, Chrome, Firefox, Tor) & Search Engines',
      summary:
        'वेब ब्राउज़र वह एप्लिकेशन सॉफ्टवेयर है जो वेब पेजों को दिखाता है, जबकि सर्च इंजन वे वेबसाइटें हैं जो इंटरनेट पर मौजूद जानकारी खोजने में मदद करती हैं।',
      keyPoints: [
        'प्रमुख वेब ब्राउज़र: Netscape Navigator (1994 का ऐतिहासिक ग्राफिकल ब्राउज़र), Microsoft Internet Explorer (IE), Google Chrome, Mozilla Firefox (ओपन सोर्स), और Tor Browser (अनाम व गोपनीय सर्फिंग)।',
        'सर्च इंजन के 3 चरण: (1) Crawling (स्पाइडर/बॉट द्वारा वेब पेज खोजना), (2) Indexing (डेटाबेस में सहेजना), (3) Ranking (सबसे सटीक परिणाम ऊपर दिखाना)।',
        'Google (विश्व का सबसे बड़ा सर्च इंजन) बनाम DuckDuckGo (गोपनीयता-केंद्रित सर्च इंजन जो यूज़र को ट्रैक नहीं करता)।',
      ],
      subSections: [
        {
          heading: '1. पाठ्यक्रम में दिए गए प्रमुख वेब ब्राउज़र्स की तुलना',
          content: [
            'परीक्षा में हर ब्राउज़र की विशेष पहचान, निर्माता और इतिहास से प्रश्न पूछे जाते हैं:',
          ],
          table: {
            headers: ['वेब ब्राउज़र', 'निर्माता / वर्ष', 'विशेषता एवं परीक्षा बिंदु'],
            rows: [
              ['Netscape Navigator', 'Netscape Communications (1994)', '1990 के दशक का प्रथम अत्यंत लोकप्रिय कमर्शियल ग्राफिकल ब्राउज़र (Marc Andreessen द्वारा)। इसने Cookies और JavaScript की नींव रखी।'],
              ['Microsoft Internet Explorer (IE)', 'Microsoft (1995)', 'Windows OS के साथ डिफ़ॉल्ट रूप से आता था। 2022 में इसे बंद कर आधुनिक "Microsoft Edge" लाया गया।'],
              ['Google Chrome', 'Google (2008)', 'Blink इंजन व V8 JavaScript पर आधारित; वर्तमान में विश्व का सर्वाधिक उपयोग किया जाने वाला तेज़ ब्राउज़र।'],
              ['Mozilla Firefox', 'Mozilla Foundation (2002/2004)', 'निःशुल्क, ओपन-सोर्स (Open Source) और मजबूत प्राइवेसी कंट्रोल वाला लोकप्रिय ब्राउज़र (Gecko इंजन)।'],
              ['Tor (The Onion Router)', 'The Tor Project', 'डेटा को कई एन्क्रिप्टेड लेयर्स (Onion Routing) से गुजारकर यूज़र का IP पता छिपाता है—अनाम (Anonymous) वेब सर्फिंग के लिए प्रसिद्ध।'],
            ],
          },
        },
        {
          heading: '2. सर्च इंजन (Google, DuckDuckGo, Bing आदि)',
          content: [
            'सर्च इंजन इंटरनेट की विशाल सूचनाओं में से कीवर्ड (Keywords) के आधार पर सटीक लिंक खोजकर देते हैं:',
          ],
          bulletPoints: [
            'Google: Larry Page और Sergey Brin द्वारा 1998 में स्थापित; PageRank एल्गोरिदम, Voice Search और AI सारांश के लिए जाना जाता है।',
            'DuckDuckGo: 2008 में Gabriel Weinberg द्वारा शुरू किया गया Privacy-first सर्च इंजन—यह सर्च इतिहास स्टोर नहीं करता और न ही पर्सनलाइज्ड विज्ञापन ट्रैकिंग करता है।',
            'अन्य प्रमुख सर्च इंजन: Microsoft Bing, Yahoo Search, Baidu (चीन), Yandex (रूस)।',
          ],
        },
      ],
      examTips: [
        'ब्राउज़र एक Client Application Software है (जैसे Chrome), जबकि Google Search एक Web Service / Search Engine है—दोनों में अंतर स्पष्ट रखें।',
        'Chrome/Firefox में Private / Incognito Mode खोलने का शॉर्टकट `Ctrl + Shift + N` (Chrome/Edge) या `Ctrl + Shift + P` (Firefox) होता है।',
      ],
    },
    {
      id: 'u4-info-system-cia',
      number: '4.4',
      titleHi: 'सूचना प्रणाली, प्रकार एवं CIA सुरक्षा मॉडल',
      titleEn: 'Information Systems, Types, CIA Model & Need for Info Security',
      summary:
        'संगठनों में डेटा को एकत्रित, प्रोसेस और वितरित करने वाली सूचना प्रणालियाँ (IS) तथा सूचना सुरक्षा का मूल आधार स्तंभ—CIA Triad (गोपनीयता, अखंडता, उपलब्धता)।',
      diagram: 'cia-triad',
      keyPoints: [
        'Information System (सूचना प्रणाली): 5 घटक — Hardware, Software, Data, People, और Process/Network।',
        'सूचना प्रणाली के 4 प्रमुख प्रकार (प्रबंधन स्तर के अनुसार): TPS (संचालन स्तर), MIS (मध्य प्रबंधन), DSS (विश्लेषण व निर्णय), ESS (शीर्ष प्रबंधन)।',
        'CIA मॉडल (Information Characteristics): C = Confidentiality (गोपनीयता), I = Integrity (अखंडता/सत्यता), A = Availability (उपलब्धता)।',
        'सूचना सुरक्षा की आवश्यकता (Need): डेटा चोरी रोकना, वित्तीय व प्रतिष्ठा की हानि से बचाव, कानूनी अनुपालन (Compliance) और व्यापार निरंतरता।',
      ],
      subSections: [
        {
          heading: '1. सूचना प्रणाली के प्रकार (Types of Information Systems)',
          content: [
            'किसी कंपनी या संस्थान में काम के स्तर के अनुसार अलग-अलग सूचना प्रणालियाँ कार्य करती हैं:',
          ],
          table: {
            headers: ['प्रणाली का नाम', 'प्रबंधन स्तर', 'मुख्य कार्य व उदाहरण'],
            rows: [
              ['TPS (Transaction Processing System)', 'संचालन स्तर (Operational)', 'दैनिक लेन-देन रिकॉर्ड करना (जैसे बैंक ATM निकासी, POS बिलिंग, पेरोल)'],
              ['MIS (Management Information System)', 'मध्यम प्रबंधन (Middle Mgmt)', 'TPS के डेटा से साप्ताहिक/मासिक सारांश रिपोर्ट तैयार करना (बिक्री रिपोर्ट)'],
              ['DSS (Decision Support System)', 'मध्यम/वरिष्ठ प्रबंधन', '"What-If" विश्लेषण और जटिल मॉडलों द्वारा गैर-नियमित निर्णय लेने में मदद'],
              ['ESS / EIS (Executive Support System)', 'शीर्ष प्रबंधन (Top Executives)', 'दीर्घकालिक रणनीतिक निर्णयों के लिए डैशबोर्ड, ग्राफ और बाहरी बाजार के रुझान दिखाना'],
            ],
          },
        },
        {
          heading: '2. सूचना सुरक्षा एवं CIA मॉडल (CIA Triad)',
          content: [
            'सूचना सुरक्षा (Information Security) का अर्थ डिजिटल व भौतिक दोनों रूपों में सूचना को अनधिकृत पहुँच, बदलाव या विनाश से बचाना है। इसका आधारभूत मॉडल CIA Triad है:',
          ],
          bulletPoints: [
            'Confidentiality (गोपनीयता): सूचना केवल अधिकृत (Authorized) व्यक्ति ही देख सके। (उपाय: Encryption, Strong Passwords, 2FA, Access Control)।',
            'Integrity (अखंडता): डेटा ट्रांसमिट या स्टोर होते समय किसी अनधिकृत व्यक्ति द्वारा बदला या बिगाड़ा न गया हो—डेटा शुद्ध और सटीक रहे। (उपाय: Hashing, Digital Signatures, Checksums)।',
            'Availability (उपलब्धता): अधिकृत यूज़र को जरूरत पड़ने पर सिस्टम और डेटा बिना किसी रुकावट (Downtime) के हर समय उपलब्ध रहे। (उपाय: Regular Backups, Redundant Servers, DDoS Protection)।',
            'Need of Information Security (आवश्यकता): ग्राहकों का विश्वास बनाए रखने, बौद्धिक संपदा (IP) की रक्षा करने, रैंसमवेयर/डेटा लीक से होने वाले करोड़ों के नुकसान से बचने और सरकारी नियमों के पालन के लिए सूचना सुरक्षा अनिवार्य है।',
          ],
        },
      ],
      examTips: [
        'CIA मॉडल में `C` का अर्थ Central Intelligence Agency नहीं, बल्कि `Confidentiality` (गोपनीयता) है!',
        'यदि कोई हैकर बैंक खाते में बैलेंस की संख्या बदल दे तो वह `Integrity` का उल्लंघन है; यदि वेबसाइट क्रैश कर दे तो `Availability` का; और पासवर्ड चुरा ले तो `Confidentiality` का उल्लंघन है।',
      ],
    },
    {
      id: 'u4-cyber-security',
      number: '4.5',
      titleHi: 'साइबर सुरक्षा, प्रमुख खतरे एवं नैतिक/व्यावसायिक मुद्दे',
      titleEn: 'Cyber Security, Phishing, Spamming, Fake News, Business & Ethical Issues',
      summary:
        'इंटरनेट से जुड़े कंप्यूटर, नेटवर्क और डेटा को साइबर हमलों से बचाना Cyber Security है। इसमें फ़िशिंग, स्पैमिंग, फेक न्यूज़, मैलवेयर, व्यावसायिक आवश्यकताएँ और नैतिक/कानूनी मुद्दे शामिल हैं।',
      diagram: 'cyber-threats',
      keyPoints: [
        'Cyber Security: इंटरनेट और डिजिटल नेटवर्क आधारित खतरों (Hacking, Malware, Phishing) से सिस्टम व डेटा की सुरक्षा (यह Information Security का एक महत्वपूर्ण हिस्सा है)।',
        'Phishing (फ़िशिंग): नकली ई-मेल, SMS (Smishing) या फर्जी वेबसाइट द्वारा यूज़र को झांसा देकर पासवर्ड, OTP या बैंक विवरण चुराना।',
        'Spamming (स्पैमिंग): बिना अनुमति के एक साथ लाखों लोगों को अवांछित विज्ञापन या धोखाधड़ी वाले बल्क संदेश/ई-मेल भेजना।',
        'Fake News (फेक न्यूज़): जानबूझकर गलत, भ्रामक या मनगढ़ंत खबरें फैलाकर अफवाह, सामाजिक तनाव या गलत धारणा पैदा करना।',
      ],
      subSections: [
        {
          heading: '1. साइबर सुरक्षा से जुड़े सामान्य मुद्दे एवं प्रमुख खतरे',
          content: [
            'डिजिटल दुनिया में उपयोगकर्ताओं और संगठनों को निम्न प्रमुख साइबर खतरों का सामना करना पड़ता है:',
          ],
          table: {
            headers: ['खतरा / मुद्दा', 'विवरण', 'बचाव का उपाय'],
            rows: [
              ['Phishing (फ़िशिंग)', 'बैंक या सरकारी संस्था के नाम से नकली लिंक भेजकर गोपनीय डेटा चुराना', 'URL डोमेन ध्यान से जाँचें, अज्ञात लिंक पर OTP/पासवर्ड न डालें'],
              ['Spamming (स्पैमिंग)', 'अवांछित बल्क ई-मेल/मैसेज की बाढ़', 'Spam Filter ऑन रखें, संदिग्ध ई-मेल Unsubscribe/Block करें'],
              ['Fake News (फेक न्यूज़)', 'सोशल मीडिया पर बिना तथ्य-जाँच के भ्रामक फोटो/खबर फैलाना', 'Fact-check पोर्टल (PIB Fact Check आदि) और विश्वसनीय स्रोत जाँचें'],
              ['Malware & Ransomware', 'Virus, Trojan, Worm या डेटा लॉक कर फिरौती माँगने वाला Ransomware', 'Antivirus अपडेट रखें, नियमित ऑफलाइन बैकअप लें'],
              ['Identity Theft & Social Engineering', 'किसी की निजी पहचान चुराना या मनोवैज्ञानिक चालाकी से राज उगलवाना', '2-Factor Authentication (2FA) और कम से कम निजी डेटा शेयर करना'],
            ],
          },
        },
        {
          heading: '2. व्यावसायिक आवश्यकता (Business Need) तथा नैतिक व पेशेवर मुद्दे (Ethical & Professional Issues)',
          content: [
            'आधुनिक डिजिटल अर्थव्यवस्था में साइबर सुरक्षा केवल तकनीकी समस्या नहीं बल्कि एक प्रमुख व्यावसायिक और नैतिक जिम्मेदारी बन चुकी है:',
          ],
          bulletPoints: [
            'Business Need (व्यावसायिक आवश्यकता): (1) ग्राहक डेटा और विश्वास की रक्षा, (2) व्यापार निरंतरता (Business Continuity — सर्वर डाउन होने से आय का नुकसान रोकना), (3) व्यापारिक रहस्यों व पेटेंट की सुरक्षा, (4) कानूनी दंड (जैसे GDPR या भारत के DPDP Act/IT Act) से बचाव।',
            'Ethical & Professional Issues (नैतिक एवं व्यावसायिक मुद्दे): (1) Privacy (निजता का सम्मान — बिना अनुमति डेटा न बेचना), (2) Intellectual Property & Copyright (सॉफ्टवेयर पायरेसी व Plagiarism/साहित्यिक चोरी से बचना), (3) Cyber Laws — भारत में साइबर अपराधों को नियंत्रित करने हेतु Information Technology (IT) Act, 2000 लागू है (धारा 66C पहचान चोरी, धारा 66D ऑनलाइन ठगी), (4) Responsible Disclosure (कमज़ोरी मिलने पर दुरुपयोग न कर संबंधित संस्था को सूचित करना)।',
          ],
        },
      ],
      examTips: [
        'भारत का राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल `cybercrime.gov.in` तथा हेल्पलाइन नंबर `1930` है।',
        'Information Security में कागज के दस्तावेज़ और डिजिटल डेटा दोनों आते हैं, जबकि Cyber Security विशेष रूप से डिजिटल व इंटरनेट-आधारित सुरक्षा से संबंधित है।',
      ],
    },
  ],
};
