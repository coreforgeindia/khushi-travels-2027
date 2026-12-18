export interface IndiaPlace {
  name: string;
  highlight: string;
  image: string;
}

export interface IndiaStateItem {
  id: string;
  name: string;
  region: string;
  description: string;
  images: [
    { src: string; alt: string },
    { src: string; alt: string }
  ];
  topPlaces: IndiaPlace[];
  href: string;
  labelX: number;
  labelY: number;
  path: string;
}

export const INDIA_STATES: IndiaStateItem[] = [
  {
    "id": "jammu-kashmir-ladakh",
    "name": "Jammu, Kashmir & Ladakh",
    "region": "North India",
    "description": "Paradise on Earth\u2014Srinagar Dal Lake shikaras, Gulmarg snow meadows, Pahalgam valleys, and Ladakh Pangong Lake.",
    "images": [
      {
        "src": "/images/hero-kashmir.jpg",
        "alt": "Srinagar & Dal Lake"
      },
      {
        "src": "/images/hero-kashmir.jpg",
        "alt": "Gulmarg"
      }
    ],
    "topPlaces": [
      {
        "name": "Srinagar & Dal Lake",
        "highlight": "Houseboats, shikaras & Mughal Gardens",
        "image": "/images/hero-kashmir.jpg"
      },
      {
        "name": "Gulmarg",
        "highlight": "Gondola cable car & snow slopes",
        "image": "/images/hero-kashmir.jpg"
      },
      {
        "name": "Pahalgam & Sonamarg",
        "highlight": "Betaab Valley & Thajiwas Glacier",
        "image": "/images/dest-manali.jpg"
      },
      {
        "name": "Leh & Khardung La",
        "highlight": "Shanti Stupa & high mountain pass",
        "image": "/images/dest-ladakh.jpg"
      },
      {
        "name": "Pangong Tso & Nubra",
        "highlight": "Cobalt alpine lake & Hunder dunes",
        "image": "/images/dest-ladakh.jpg"
      }
    ],
    "href": "/destinations/north-india",
    "labelX": 238,
    "labelY": 135,
    "path": "M196,61 L202,61 L204,64 L214,63 L217,71 L227,71 L231,78 L230,89 L236,97 L245,97 L259,107 L269,110 L280,109 L298,96 L315,94 L334,110 L341,110 L333,134 L320,142 L317,153 L304,156 L308,162 L305,171 L310,178 L316,178 L315,185 L321,193 L320,197 L312,199 L309,203 L303,203 L299,195 L288,200 L289,194 L287,192 L282,194 L276,185 L263,189 L257,183 L243,179 L228,187 L230,195 L225,202 L213,204 L209,200 L198,200 L196,189 L190,192 L172,181 L171,159 L166,140 L181,127 L183,122 L174,117 L175,110 L172,107 L161,104 L157,98 L145,98 L144,87 L152,82 L158,72 L174,72 L177,70 L175,66 L182,68 L195,62 Z"
  },
  {
    "id": "himachal-pradesh",
    "name": "Himachal Pradesh",
    "region": "North India",
    "description": "Himalayan hill retreats\u2014Shimla colonial ridge, Manali pine valleys, Atal Tunnel, and Spiti Valley monasteries.",
    "images": [
      {
        "src": "/images/dest-manali.jpg",
        "alt": "Manali & Solang Valley"
      },
      {
        "src": "/images/gallery-spiti.jpg",
        "alt": "Spiti Valley"
      }
    ],
    "topPlaces": [
      {
        "name": "Manali & Solang Valley",
        "highlight": "Snow adventures & cedar forests",
        "image": "/images/dest-manali.jpg"
      },
      {
        "name": "Spiti Valley",
        "highlight": "Key Monastery & Chandratal Lake",
        "image": "/images/gallery-spiti.jpg"
      },
      {
        "name": "Shimla & Kufri",
        "highlight": "The Ridge & Himalayan views",
        "image": "/images/dest-manali.jpg"
      },
      {
        "name": "Dharamshala & McLeodganj",
        "highlight": "Tibetan culture & Dhauladhar peaks",
        "image": "/images/weekend-packages/coorg/namdroling.jpg"
      },
      {
        "name": "Kasol & Tosh",
        "highlight": "Parvati Valley riverside trails",
        "image": "/images/gallery-spiti.jpg"
      }
    ],
    "href": "/destinations/north-india",
    "labelX": 261,
    "labelY": 215,
    "path": "M248,179 L265,190 L276,185 L282,194 L289,192 L288,199 L293,200 L293,207 L300,215 L302,236 L289,234 L279,239 L274,246 L276,258 L272,261 L266,260 L265,257 L260,258 L260,254 L248,245 L247,237 L242,233 L237,234 L223,209 L223,206 L230,203 L228,197 L231,193 L228,186 L233,186 L241,180 L247,180 Z"
  },
  {
    "id": "punjab",
    "name": "Punjab",
    "region": "North India",
    "description": "Golden Temple spirituality in Amritsar, Wagah Border ceremony, Jallianwala Bagh, and vibrant heritage.",
    "images": [
      {
        "src": "/images/weekend-packages/tirupati-vellore/golden-temple.jpg",
        "alt": "Golden Temple (Harmandir Sahib)"
      },
      {
        "src": "/images/dest-jaipur.jpg",
        "alt": "Wagah Border"
      }
    ],
    "topPlaces": [
      {
        "name": "Golden Temple (Harmandir Sahib)",
        "highlight": "Sacred Amritsar Sikh shrine",
        "image": "/images/weekend-packages/tirupati-vellore/golden-temple.jpg"
      },
      {
        "name": "Wagah Border",
        "highlight": "Iconic evening Beating Retreat",
        "image": "/images/dest-jaipur.jpg"
      },
      {
        "name": "Jallianwala Bagh",
        "highlight": "Historic national memorial",
        "image": "/images/tour-udaipur.jpg"
      },
      {
        "name": "Patiala Qila Mubarak",
        "highlight": "Royal Phulkari & fort heritage",
        "image": "/images/dest-jaipur.jpg"
      },
      {
        "name": "Anandpur Sahib",
        "highlight": "Virasat-e-Khalsa heritage museum",
        "image": "/images/weekend-packages/tirupati-vellore/golden-temple.jpg"
      }
    ],
    "href": "/destinations/north-india",
    "labelX": 216,
    "labelY": 248,
    "path": "M216,204 L221,204 L234,229 L246,236 L251,248 L250,252 L254,254 L254,260 L246,265 L246,269 L237,269 L235,272 L237,277 L233,281 L225,278 L224,280 L218,279 L215,284 L211,284 L212,280 L201,274 L178,273 L180,267 L178,261 L198,241 L194,240 L195,219 L213,210 L215,205 Z"
  },
  {
    "id": "uttarakhand",
    "name": "Uttarakhand",
    "region": "North India",
    "description": "Devbhoomi Himalayas\u2014Rishikesh Ganga Aarti, Haridwar, Nainital emerald lake, Mussoorie, and Valley of Flowers.",
    "images": [
      {
        "src": "/images/gallery-rishikesh.jpg",
        "alt": "Rishikesh"
      },
      {
        "src": "/images/tour-varanasi.jpg",
        "alt": "Haridwar"
      }
    ],
    "topPlaces": [
      {
        "name": "Rishikesh",
        "highlight": "Ganga rafting & Triveni Ghat Aarti",
        "image": "/images/gallery-rishikesh.jpg"
      },
      {
        "name": "Haridwar",
        "highlight": "Har Ki Pauri evening Ganga Aarti",
        "image": "/images/tour-varanasi.jpg"
      },
      {
        "name": "Nainital",
        "highlight": "Naini Lake & Naina Devi hills",
        "image": "/images/gallery-spiti.jpg"
      },
      {
        "name": "Mussoorie",
        "highlight": "Queen of Hills & Kempty Falls",
        "image": "/images/dest-manali.jpg"
      },
      {
        "name": "Jim Corbett National Park",
        "highlight": "India oldest Bengal Tiger reserve",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      }
    ],
    "href": "/destinations/north-india",
    "labelX": 311,
    "labelY": 267,
    "path": "M306,232 L311,233 L320,244 L328,244 L332,250 L336,250 L339,257 L356,265 L341,281 L338,297 L331,306 L317,304 L309,297 L305,298 L301,294 L305,288 L296,281 L288,279 L282,282 L279,278 L275,278 L278,268 L273,262 L276,258 L276,241 L289,234 L302,237 L305,233 Z"
  },
  {
    "id": "haryana-delhi",
    "name": "Delhi & Haryana",
    "region": "North India",
    "description": "India capital region\u2014Red Fort, Qutub Minar, India Gate, Akshardham, and Kurukshetra heritage.",
    "images": [
      {
        "src": "/images/dest-jaipur.jpg",
        "alt": "Red Fort & Chandni Chowk"
      },
      {
        "src": "/images/tour-udaipur.jpg",
        "alt": "Qutub Minar & Humayun Tomb"
      }
    ],
    "topPlaces": [
      {
        "name": "Red Fort & Chandni Chowk",
        "highlight": "UNESCO Mughal citadel in Old Delhi",
        "image": "/images/dest-jaipur.jpg"
      },
      {
        "name": "Qutub Minar & Humayun Tomb",
        "highlight": "Iconic sandstone UNESCO monuments",
        "image": "/images/tour-udaipur.jpg"
      },
      {
        "name": "India Gate & Kartavya Path",
        "highlight": "Grand ceremonial boulevard",
        "image": "/images/dest-jaipur.jpg"
      },
      {
        "name": "Akshardham Temple",
        "highlight": "Carved pink sandstone spiritual complex",
        "image": "/images/weekend-packages/tirupati-vellore/golden-temple.jpg"
      },
      {
        "name": "Kurukshetra Brahma Sarovar",
        "highlight": "Ancient Mahabharata heritage",
        "image": "/images/tour-varanasi.jpg"
      }
    ],
    "href": "/destinations/north-india",
    "labelX": 239,
    "labelY": 296,
    "path": "M254,250 L258,251 L262,259 L266,258 L271,262 L270,267 L259,280 L261,305 L253,313 L258,318 L264,316 L268,318 L269,333 L259,336 L256,340 L254,340 L253,325 L248,330 L241,328 L235,332 L235,335 L232,335 L232,325 L219,311 L216,297 L208,296 L202,291 L196,293 L197,282 L193,281 L194,276 L202,274 L211,280 L212,285 L217,280 L223,279 L231,282 L237,277 L236,270 L244,270 L247,263 L254,260 L254,251 Z"
  },
  {
    "id": "uttar-pradesh",
    "name": "Uttar Pradesh (Kashi & Ayodhya)",
    "region": "North India",
    "description": "India spiritual and architectural heartland\u2014Varanasi Kashi Vishwanath, Ayodhya Ram Mandir, Prayagraj Sangam & Taj Mahal.",
    "images": [
      {
        "src": "/images/tour-varanasi.jpg",
        "alt": "Varanasi (Kashi)"
      },
      {
        "src": "/images/tour-varanasi.jpg",
        "alt": "Ayodhya"
      }
    ],
    "topPlaces": [
      {
        "name": "Varanasi (Kashi)",
        "highlight": "Kashi Vishwanath & Ganga Aarti",
        "image": "/images/tour-varanasi.jpg"
      },
      {
        "name": "Ayodhya",
        "highlight": "Sri Ram Janmabhoomi & Saryu Aarti",
        "image": "/images/tour-varanasi.jpg"
      },
      {
        "name": "Prayagraj Triveni Sangam",
        "highlight": "Sacred confluence of three rivers",
        "image": "/images/gallery-rishikesh.jpg"
      },
      {
        "name": "Agra (Taj Mahal)",
        "highlight": "Iconic ivory-white marble wonder",
        "image": "/images/dest-jaipur.jpg"
      },
      {
        "name": "Sarnath",
        "highlight": "Dhamek Stupa Buddhist pilgrimage",
        "image": "/images/weekend-packages/coorg/namdroling.jpg"
      }
    ],
    "href": "/packages/kashi-triveni-ayodhya-pilgrimage",
    "labelX": 345,
    "labelY": 359,
    "path": "M271,262 L278,265 L274,275 L276,278 L284,282 L287,279 L297,281 L305,287 L301,293 L303,296 L310,298 L311,301 L324,306 L334,305 L342,312 L347,311 L361,320 L377,333 L384,332 L394,340 L400,338 L403,344 L415,349 L417,345 L424,345 L428,348 L433,360 L439,366 L431,372 L436,376 L433,382 L440,389 L445,389 L448,394 L435,394 L415,410 L415,419 L419,424 L415,430 L416,438 L412,445 L404,445 L401,442 L403,432 L400,423 L389,424 L370,409 L364,410 L361,416 L353,416 L349,411 L339,414 L341,408 L338,403 L327,411 L318,411 L316,406 L314,411 L310,411 L305,406 L307,403 L305,400 L297,404 L300,424 L305,426 L305,433 L302,436 L291,434 L286,420 L291,410 L290,402 L302,394 L309,376 L303,366 L293,365 L286,359 L284,362 L275,361 L273,357 L270,357 L273,352 L271,349 L264,345 L264,335 L270,331 L268,329 L269,320 L261,306 L259,283 L262,273 L271,263 Z"
  },
  {
    "id": "rajasthan",
    "name": "Rajasthan",
    "region": "North-West India",
    "description": "Land of Kings\u2014Jaipur pink palaces, Udaipur romantic lakes, Jodhpur blue forts, and golden Jaisalmer dunes.",
    "images": [
      {
        "src": "/images/dest-jaipur.jpg",
        "alt": "Jaipur (Pink City)"
      },
      {
        "src": "/images/tour-udaipur.jpg",
        "alt": "Udaipur (City of Lakes)"
      }
    ],
    "topPlaces": [
      {
        "name": "Jaipur (Pink City)",
        "highlight": "Hawa Mahal, Amer Fort & City Palace",
        "image": "/images/dest-jaipur.jpg"
      },
      {
        "name": "Udaipur (City of Lakes)",
        "highlight": "Lake Pichola & Royal City Palace",
        "image": "/images/tour-udaipur.jpg"
      },
      {
        "name": "Jodhpur",
        "highlight": "Mehrangarh Fort & Blue City",
        "image": "/images/dest-jaipur.jpg"
      },
      {
        "name": "Jaisalmer",
        "highlight": "Sonar Quila & Sam Sand Dunes",
        "image": "/images/tour-udaipur.jpg"
      },
      {
        "name": "Pushkar & Mount Abu",
        "highlight": "Brahma Temple & Dilwara marble art",
        "image": "/images/dest-jaipur.jpg"
      }
    ],
    "href": "/destinations/north-india",
    "labelX": 176,
    "labelY": 369,
    "path": "M175,271 L178,271 L179,274 L192,274 L193,280 L196,281 L197,293 L216,295 L218,309 L232,324 L231,334 L234,336 L240,328 L247,331 L250,326 L254,325 L254,339 L264,336 L264,345 L272,350 L270,356 L272,360 L267,363 L268,365 L275,361 L287,360 L288,362 L244,393 L243,398 L247,405 L260,406 L264,403 L266,407 L266,411 L256,412 L253,415 L252,420 L257,422 L257,429 L252,429 L254,438 L249,438 L247,435 L236,435 L227,446 L221,447 L218,442 L225,442 L227,424 L225,422 L213,423 L213,413 L208,418 L202,418 L205,423 L200,426 L199,435 L203,437 L205,443 L202,455 L195,458 L194,461 L198,463 L195,467 L184,465 L183,462 L172,456 L171,451 L167,451 L166,441 L160,440 L161,432 L158,429 L151,432 L145,428 L142,429 L139,425 L108,423 L98,404 L97,396 L88,395 L83,388 L85,371 L69,366 L70,355 L80,344 L85,333 L94,330 L103,339 L109,335 L125,333 L128,326 L137,318 L140,309 L156,299 L164,285 L166,274 L174,272 Z"
  },
  {
    "id": "arunachal-pradesh",
    "name": "Arunachal Pradesh",
    "region": "North-East India",
    "description": "Land of the Dawn-Lit Mountains\u2014Tawang Monastery, Ziro Valley, Sela Pass, and Bomdila.",
    "images": [
      {
        "src": "/images/weekend-packages/coorg/namdroling.jpg",
        "alt": "Tawang Monastery"
      },
      {
        "src": "/images/dest-ladakh.jpg",
        "alt": "Sela Pass"
      }
    ],
    "topPlaces": [
      {
        "name": "Tawang Monastery",
        "highlight": "Largest Buddhist monastery in India",
        "image": "/images/weekend-packages/coorg/namdroling.jpg"
      },
      {
        "name": "Sela Pass",
        "highlight": "13,700-ft snow-clad Himalayan pass",
        "image": "/images/dest-ladakh.jpg"
      },
      {
        "name": "Ziro Valley",
        "highlight": "Emerald pine hills & Apatani heritage",
        "image": "/images/weekend-packages/munnar.jpg"
      },
      {
        "name": "Bomdila",
        "highlight": "Orchid sanctuaries & mountain views",
        "image": "/images/dest-manali.jpg"
      },
      {
        "name": "Namdapha National Park",
        "highlight": "Biodiverse Eastern Himalayan park",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 699,
    "labelY": 328,
    "path": "M734,289 L739,293 L737,301 L743,299 L747,304 L747,309 L742,316 L766,323 L767,333 L755,342 L761,355 L756,354 L750,348 L739,351 L715,368 L714,360 L721,352 L729,351 L734,346 L729,344 L730,330 L705,337 L703,340 L690,341 L680,355 L670,361 L659,361 L653,358 L636,361 L635,349 L631,345 L624,344 L626,338 L646,334 L652,325 L663,318 L665,312 L679,309 L684,302 L698,293 L715,298 L733,290 Z"
  },
  {
    "id": "sikkim",
    "name": "Sikkim",
    "region": "North-East India",
    "description": "Kanchenjunga peaks, Gangtok MG Marg, Tsomgo glacial lake, Nathula Pass, and Lachung Yumthang Valley.",
    "images": [
      {
        "src": "/images/dest-manali.jpg",
        "alt": "Gangtok & MG Marg"
      },
      {
        "src": "/images/dest-ladakh.jpg",
        "alt": "Tsomgo Lake & Nathula"
      }
    ],
    "topPlaces": [
      {
        "name": "Gangtok & MG Marg",
        "highlight": "Vibrant Himalayan hill capital",
        "image": "/images/dest-manali.jpg"
      },
      {
        "name": "Tsomgo Lake & Nathula",
        "highlight": "High-altitude glacial lake & border pass",
        "image": "/images/dest-ladakh.jpg"
      },
      {
        "name": "Yumthang Valley",
        "highlight": "Valley of Flowers in North Sikkim",
        "image": "/images/gallery-spiti.jpg"
      },
      {
        "name": "Pelling",
        "highlight": "Kanchenjunga sunrise & Skywalk",
        "image": "/images/hero-kashmir.jpg"
      },
      {
        "name": "Rumtek Monastery",
        "highlight": "Sacred Kagyu Buddhist seat",
        "image": "/images/weekend-packages/coorg/namdroling.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 543,
    "labelY": 342,
    "path": "M547,327 L553,330 L555,351 L545,355 L536,355 L533,353 L535,332 L546,328 Z"
  },
  {
    "id": "assam",
    "name": "Assam",
    "region": "North-East India",
    "description": "Kaziranga one-horned rhinos, Majuli river island, Kamakhya Temple, and sprawling Brahmaputra tea estates.",
    "images": [
      {
        "src": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
        "alt": "Kaziranga National Park"
      },
      {
        "src": "/images/dest-kerala.jpg",
        "alt": "Majuli River Island"
      }
    ],
    "topPlaces": [
      {
        "name": "Kaziranga National Park",
        "highlight": "UNESCO one-horned rhino safaris",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Majuli River Island",
        "highlight": "World largest river island & Satras",
        "image": "/images/dest-kerala.jpg"
      },
      {
        "name": "Kamakhya Temple",
        "highlight": "Revered Nilachal Hill shrine in Guwahati",
        "image": "/images/weekend-packages/tirupati-vellore/tirumala.jpg"
      },
      {
        "name": "Manas National Park",
        "highlight": "Himalayan foothills tiger reserve",
        "image": "/images/weekend-packages/dandeli.jpg"
      },
      {
        "name": "Jorhat Tea Gardens",
        "highlight": "Historic Assam tea estate tours",
        "image": "/images/tour-munnar.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 654,
    "labelY": 376,
    "path": "M723,331 L731,331 L728,341 L733,348 L723,351 L715,360 L695,367 L682,382 L679,391 L667,398 L669,406 L660,422 L658,433 L651,431 L647,437 L640,434 L640,429 L637,427 L639,419 L651,406 L648,402 L649,397 L642,393 L637,395 L637,385 L624,387 L621,391 L599,388 L585,392 L581,398 L578,397 L579,389 L575,382 L582,379 L583,368 L588,362 L615,365 L618,362 L625,364 L650,359 L662,362 L671,361 L689,342 L701,341 L704,337 L722,332 Z"
  },
  {
    "id": "bihar",
    "name": "Bihar",
    "region": "East India",
    "description": "Bodh Gaya Mahabodhi Temple, ancient Nalanda University ruins, Rajgir hills, and Vaishali.",
    "images": [
      {
        "src": "/images/weekend-packages/coorg/namdroling.jpg",
        "alt": "Bodh Gaya"
      },
      {
        "src": "/images/weekend-packages/hampi/lotus-mahal.jpg",
        "alt": "Nalanda Ruins"
      }
    ],
    "topPlaces": [
      {
        "name": "Bodh Gaya",
        "highlight": "UNESCO Mahabodhi Temple & Bodhi Tree",
        "image": "/images/weekend-packages/coorg/namdroling.jpg"
      },
      {
        "name": "Nalanda Ruins",
        "highlight": "Ancient 5th-century Buddhist university",
        "image": "/images/weekend-packages/hampi/lotus-mahal.jpg"
      },
      {
        "name": "Rajgir",
        "highlight": "Vishwa Shanti Stupa & ropeway",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      },
      {
        "name": "Patna Sahib",
        "highlight": "Takht Sri Harmandir Ji",
        "image": "/images/weekend-packages/tirupati-vellore/golden-temple.jpg"
      },
      {
        "name": "Vaishali",
        "highlight": "Ashokan Pillar & Buddhist heritage",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 472,
    "labelY": 395,
    "path": "M433,345 L448,349 L449,356 L464,366 L475,363 L477,370 L494,370 L500,374 L508,371 L515,376 L518,374 L534,376 L535,369 L539,368 L539,376 L527,388 L533,400 L525,406 L515,408 L508,424 L502,424 L494,430 L491,430 L483,420 L477,420 L473,425 L462,430 L452,428 L446,433 L433,425 L419,427 L416,420 L416,408 L433,395 L451,394 L433,384 L436,378 L431,371 L438,369 L439,366 L428,350 L428,346 L432,346 Z"
  },
  {
    "id": "north-bengal",
    "name": "North Bengal (Darjeeling)",
    "region": "East India",
    "description": "Darjeeling Himalayan Railway, Tiger Hill sunrise over Kanchenjunga, Kalimpong, and Dooars forests.",
    "images": [
      {
        "src": "/images/tour-munnar.jpg",
        "alt": "Darjeeling"
      },
      {
        "src": "/images/hero-kashmir.jpg",
        "alt": "Tiger Hill"
      }
    ],
    "topPlaces": [
      {
        "name": "Darjeeling",
        "highlight": "Toy Train, Batasia Loop & tea gardens",
        "image": "/images/tour-munnar.jpg"
      },
      {
        "name": "Tiger Hill",
        "highlight": "Golden sunrise over Kanchenjunga",
        "image": "/images/hero-kashmir.jpg"
      },
      {
        "name": "Kalimpong",
        "highlight": "Orchid nurseries & monasteries",
        "image": "/images/weekend-packages/ooty.jpg"
      },
      {
        "name": "Mirik Lake",
        "highlight": "Pine-fringed Sumendu Lake",
        "image": "/images/weekend-packages/munnar/kundala-lake.jpg"
      },
      {
        "name": "Jaldapara & Dooars",
        "highlight": "Lush tea-estate wildlife sanctuaries",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 559,
    "labelY": 369,
    "path": "M547,353 L551,353 L561,363 L583,366 L582,379 L575,381 L569,387 L559,380 L558,375 L557,379 L554,379 L545,372 L540,372 L533,354 L542,356 L546,354 Z"
  },
  {
    "id": "nagaland",
    "name": "Nagaland",
    "region": "North-East India",
    "description": "Dzukou Valley emerald ridges, Kohima Hornbill Festival, Khonoma green village, and Mon heritage.",
    "images": [
      {
        "src": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg",
        "alt": "Dzukou Valley"
      },
      {
        "src": "/images/weekend-packages/coorg.jpg",
        "alt": "Kohima & Kisama"
      }
    ],
    "topPlaces": [
      {
        "name": "Dzukou Valley",
        "highlight": "Bamboo-carpeted valley & seasonal lilies",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      },
      {
        "name": "Kohima & Kisama",
        "highlight": "Hornbill Festival heritage village",
        "image": "/images/weekend-packages/coorg.jpg"
      },
      {
        "name": "Khonoma Green Village",
        "highlight": "India first green conservation village",
        "image": "/images/weekend-packages/chikmagalur.jpg"
      },
      {
        "name": "Shilloi Lake",
        "highlight": "Scenic foot-shaped mountain lake",
        "image": "/images/weekend-packages/munnar/kundala-lake.jpg"
      },
      {
        "name": "Mokokchung",
        "highlight": "Ao Naga cultural heartland",
        "image": "/images/weekend-packages/wayanad.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 694,
    "labelY": 385,
    "path": "M709,362 L713,362 L713,368 L709,374 L711,383 L709,394 L700,402 L697,401 L697,396 L689,400 L680,399 L674,407 L670,408 L667,398 L681,388 L682,382 L693,368 L708,363 Z"
  },
  {
    "id": "madhya-pradesh",
    "name": "Madhya Pradesh",
    "region": "Central India",
    "description": "Heart of Incredible India\u2014Khajuraho UNESCO temples, Bandhavgarh & Kanha tigers, Ujjain Mahakaleshwar, and Sanchi.",
    "images": [
      {
        "src": "/images/weekend-packages/hampi/vijaya-vittala.jpg",
        "alt": "Khajuraho Temples"
      },
      {
        "src": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
        "alt": "Bandhavgarh & Kanha"
      }
    ],
    "topPlaces": [
      {
        "name": "Khajuraho Temples",
        "highlight": "UNESCO 10th-century sandstone sculptures",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      },
      {
        "name": "Bandhavgarh & Kanha",
        "highlight": "Premier Bengal Tiger safari parks",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Ujjain Mahakaleshwar",
        "highlight": "Sacred Jyotirlinga & Mahakal Lok",
        "image": "/images/tour-varanasi.jpg"
      },
      {
        "name": "Sanchi Stupa",
        "highlight": "3rd-century BCE Buddhist monument",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      },
      {
        "name": "Pachmarhi",
        "highlight": "Satpura hill station & waterfalls",
        "image": "/images/karnataka/jog-falls.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 289,
    "labelY": 454,
    "path": "M288,363 L305,367 L309,374 L301,396 L294,398 L289,404 L291,411 L286,419 L287,427 L292,434 L296,432 L302,436 L306,431 L306,427 L301,425 L296,407 L296,404 L302,401 L306,401 L304,409 L312,412 L314,407 L318,407 L320,412 L326,412 L330,407 L339,404 L341,415 L349,411 L355,417 L359,417 L363,410 L372,409 L390,424 L402,424 L402,436 L399,443 L391,447 L376,448 L373,452 L383,456 L385,467 L374,481 L363,484 L357,489 L349,507 L349,514 L343,512 L338,506 L320,508 L317,505 L311,505 L304,510 L291,507 L284,512 L271,514 L267,511 L270,506 L265,502 L255,506 L245,519 L236,521 L233,513 L211,512 L206,507 L194,505 L193,497 L184,498 L182,487 L187,485 L185,481 L193,474 L191,468 L199,464 L194,460 L204,452 L205,442 L200,436 L199,427 L206,422 L202,418 L207,418 L213,413 L213,423 L226,422 L225,443 L218,443 L221,448 L228,445 L235,435 L248,435 L252,439 L253,429 L258,427 L258,424 L252,421 L254,414 L264,412 L266,408 L264,404 L260,406 L246,404 L245,391 L287,364 Z"
  },
  {
    "id": "west-bengal",
    "name": "West Bengal",
    "region": "East India",
    "description": "Kolkata Victoria Memorial, Howrah Bridge, Sundarbans mangrove delta, Shantiniketan, and Bishnupur.",
    "images": [
      {
        "src": "/images/karnataka/mysore-palace.jpg",
        "alt": "Victoria Memorial"
      },
      {
        "src": "/images/weekend-packages/gokarna/honnavar.jpg",
        "alt": "Sundarbans National Park"
      }
    ],
    "topPlaces": [
      {
        "name": "Victoria Memorial",
        "highlight": "Iconic marble landmark in Kolkata",
        "image": "/images/karnataka/mysore-palace.jpg"
      },
      {
        "name": "Sundarbans National Park",
        "highlight": "UNESCO mangrove tiger delta",
        "image": "/images/weekend-packages/gokarna/honnavar.jpg"
      },
      {
        "name": "Howrah Bridge & Dakshineswar",
        "highlight": "Hooghly riverfront & heritage temples",
        "image": "/images/tour-varanasi.jpg"
      },
      {
        "name": "Shantiniketan",
        "highlight": "Visva-Bharati cultural heritage town",
        "image": "/images/weekend-packages/pondicherry.jpg"
      },
      {
        "name": "Bishnupur",
        "highlight": "Famous terracotta temple architecture",
        "image": "/images/karnataka/badami-caves.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 527,
    "labelY": 461,
    "path": "M540,373 L543,374 L543,379 L534,390 L553,401 L555,409 L546,408 L541,417 L537,417 L533,423 L543,433 L550,434 L550,444 L546,450 L551,455 L550,460 L556,464 L554,470 L559,490 L559,504 L539,506 L535,497 L528,504 L519,506 L513,497 L508,499 L502,493 L504,487 L494,475 L495,470 L481,467 L478,460 L482,456 L490,458 L493,453 L501,451 L504,446 L512,446 L514,441 L519,442 L527,432 L531,416 L526,412 L525,405 L533,400 L533,395 L528,391 L528,385 L540,374 Z"
  },
  {
    "id": "meghalaya",
    "name": "Meghalaya",
    "region": "North-East India",
    "description": "Abode of Clouds\u2014Cherrapunji Nohkalikai Falls, Double Decker Living Root Bridges, Dawki crystal river, and Shillong.",
    "images": [
      {
        "src": "/images/karnataka/jog-falls.jpg",
        "alt": "Cherrapunji (Sohra)"
      },
      {
        "src": "/images/weekend-packages/wayanad/soochipara.jpg",
        "alt": "Nongriat Root Bridges"
      }
    ],
    "topPlaces": [
      {
        "name": "Cherrapunji (Sohra)",
        "highlight": "Nohkalikai Falls & Mawsmai Caves",
        "image": "/images/karnataka/jog-falls.jpg"
      },
      {
        "name": "Nongriat Root Bridges",
        "highlight": "Iconic living bio-engineered bridges",
        "image": "/images/weekend-packages/wayanad/soochipara.jpg"
      },
      {
        "name": "Dawki & Umngot River",
        "highlight": "Glass-clear emerald river boating",
        "image": "/images/dest-andaman.jpg"
      },
      {
        "name": "Shillong & Umiam Lake",
        "highlight": "Scotland of the East hill capital",
        "image": "/images/weekend-packages/munnar/kundala-lake.jpg"
      },
      {
        "name": "Mawlynnong",
        "highlight": "Cleanest village in Asia",
        "image": "/images/weekend-packages/coorg.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 615,
    "labelY": 400,
    "path": "M629,386 L638,386 L636,393 L649,397 L648,402 L651,408 L644,414 L634,409 L601,410 L587,409 L577,405 L584,392 L596,389 L618,392 L623,387 L628,387 Z"
  },
  {
    "id": "manipur",
    "name": "Manipur",
    "region": "North-East India",
    "description": "Loktak floating phumdis lake, Keibul Lamjao National Park, Kangla Fort, and Shirui Lily hills.",
    "images": [
      {
        "src": "/images/dest-kerala.jpg",
        "alt": "Loktak Lake"
      },
      {
        "src": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
        "alt": "Keibul Lamjao"
      }
    ],
    "topPlaces": [
      {
        "name": "Loktak Lake",
        "highlight": "World only floating lake & phumdis",
        "image": "/images/dest-kerala.jpg"
      },
      {
        "name": "Keibul Lamjao",
        "highlight": "Floating national park of Sangai deer",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Kangla Fort",
        "highlight": "Ancient Meitei royal palace citadel",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Imphal War Cemetery",
        "highlight": "Serene historic memorial gardens",
        "image": "/images/weekend-packages/ooty/botanical-garden.jpg"
      },
      {
        "name": "Ukhrul Shirui Hills",
        "highlight": "Misty peaks & rare Shirui Lily",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 680,
    "labelY": 421,
    "path": "M695,396 L697,396 L697,408 L701,411 L701,417 L691,433 L687,446 L659,439 L659,428 L667,408 L672,408 L678,400 L685,401 L694,397 Z"
  },
  {
    "id": "jharkhand",
    "name": "Jharkhand",
    "region": "East India",
    "description": "Baidyanath Dham Jyotirlinga in Deoghar, Hundru Falls, Betla National Park, and Netarhat hill station.",
    "images": [
      {
        "src": "/images/tour-varanasi.jpg",
        "alt": "Deoghar Baidyanath Dham"
      },
      {
        "src": "/images/karnataka/jog-falls.jpg",
        "alt": "Hundru & Dassam Falls"
      }
    ],
    "topPlaces": [
      {
        "name": "Deoghar Baidyanath Dham",
        "highlight": "Revered 12 Jyotirlinga pilgrimage",
        "image": "/images/tour-varanasi.jpg"
      },
      {
        "name": "Hundru & Dassam Falls",
        "highlight": "Dramatic Chota Nagpur waterfalls",
        "image": "/images/karnataka/jog-falls.jpg"
      },
      {
        "name": "Netarhat",
        "highlight": "Queen of Chotanagpur sunrise hills",
        "image": "/images/weekend-packages/horsley-hills.jpg"
      },
      {
        "name": "Betla National Park",
        "highlight": "Palamau Tiger Reserve safaris",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Parasnath (Shikharji)",
        "highlight": "Highest hill & sacred Jain pilgrimage",
        "image": "/images/weekend-packages/chikmagalur/mullayanagiri.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 470,
    "labelY": 450,
    "path": "M520,406 L524,406 L530,415 L529,426 L520,442 L514,441 L511,447 L505,445 L491,458 L485,455 L480,456 L478,461 L482,467 L493,470 L493,473 L502,481 L503,490 L497,491 L484,482 L481,495 L477,496 L475,493 L459,493 L457,483 L438,486 L432,482 L432,479 L438,478 L442,471 L435,469 L431,459 L432,453 L428,454 L424,446 L416,439 L415,428 L434,425 L440,427 L445,433 L451,429 L460,431 L472,426 L475,421 L485,421 L493,430 L500,425 L507,425 L513,410 L519,407 Z"
  },
  {
    "id": "gujarat",
    "name": "Gujarat",
    "region": "West India",
    "description": "White Rann of Kutch, Statue of Unity, Gir Asiatic Lions, Somnath & Dwarka temples, and Rani ki Vav.",
    "images": [
      {
        "src": "/images/dest-ladakh.jpg",
        "alt": "Rann of Kutch"
      },
      {
        "src": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
        "alt": "Gir National Park"
      }
    ],
    "topPlaces": [
      {
        "name": "Rann of Kutch",
        "highlight": "Surreal white salt desert & Rann Utsav",
        "image": "/images/dest-ladakh.jpg"
      },
      {
        "name": "Gir National Park",
        "highlight": "Only home of wild Asiatic Lions",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Somnath & Dwarka",
        "highlight": "Sacred coastal Jyotirlinga & Char Dham",
        "image": "/images/weekend-packages/gokarna/murudeshwara.jpg"
      },
      {
        "name": "Statue of Unity",
        "highlight": "World tallest statue at Kevadia",
        "image": "/images/weekend-packages/lepakshi-adiyogi/adiyogi-statue.jpg"
      },
      {
        "name": "Rani ki Vav (Patan)",
        "highlight": "UNESCO 11th-century stepwell",
        "image": "/images/karnataka/badami-caves.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 120,
    "labelY": 476,
    "path": "M107,423 L112,425 L134,424 L153,433 L158,429 L159,438 L163,442 L166,441 L167,450 L173,457 L188,465 L192,472 L191,478 L183,482 L187,484 L182,488 L183,498 L176,503 L178,516 L173,520 L178,525 L179,531 L175,535 L168,533 L166,544 L162,546 L158,541 L151,544 L154,539 L154,527 L148,518 L150,506 L147,504 L148,498 L144,498 L145,492 L150,489 L139,489 L136,499 L137,509 L131,520 L103,531 L90,526 L55,490 L55,486 L63,489 L83,482 L93,468 L87,465 L84,471 L75,475 L63,474 L51,468 L46,464 L47,461 L43,456 L44,450 L48,447 L45,443 L50,440 L50,435 L71,434 L78,438 L94,431 L100,436 L106,429 L106,424 Z"
  },
  {
    "id": "tripura",
    "name": "Tripura",
    "region": "North-East India",
    "description": "Neermahal water palace, Ujjayanta Palace, Unakoti rock-cut bas-reliefs, and Sepahijala wildlife.",
    "images": [
      {
        "src": "/images/tour-udaipur.jpg",
        "alt": "Neermahal Water Palace"
      },
      {
        "src": "/images/karnataka/badami-caves.jpg",
        "alt": "Unakoti"
      }
    ],
    "topPlaces": [
      {
        "name": "Neermahal Water Palace",
        "highlight": "Lake palace in Rudrasagar",
        "image": "/images/tour-udaipur.jpg"
      },
      {
        "name": "Unakoti",
        "highlight": "Ancient colossal rock-cut Shiva reliefs",
        "image": "/images/karnataka/badami-caves.jpg"
      },
      {
        "name": "Ujjayanta Palace",
        "highlight": "Royal neo-classical Agartala palace",
        "image": "/images/karnataka/mysore-palace.jpg"
      },
      {
        "name": "Tripura Sundari Temple",
        "highlight": "One of the 51 Shakti Peethas",
        "image": "/images/weekend-packages/tirupati-vellore/tirumala.jpg"
      },
      {
        "name": "Jampui Hills",
        "highlight": "Oranges & misty eastern hill views",
        "image": "/images/weekend-packages/yercaud.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 626,
    "labelY": 448,
    "path": "M636,427 L640,429 L640,447 L639,450 L631,452 L627,468 L622,469 L618,463 L615,464 L611,450 L615,442 L629,437 L636,431 L636,428 Z"
  },
  {
    "id": "mizoram",
    "name": "Mizoram",
    "region": "North-East India",
    "description": "Aizawl hillside city, Reiek Tlang peak, Vantawng Falls, and Phawngpui Blue Mountain.",
    "images": [
      {
        "src": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg",
        "alt": "Reiek Tlang"
      },
      {
        "src": "/images/karnataka/jog-falls.jpg",
        "alt": "Vantawng Falls"
      }
    ],
    "topPlaces": [
      {
        "name": "Reiek Tlang",
        "highlight": "Misty ridge & traditional Mizo village",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      },
      {
        "name": "Vantawng Falls",
        "highlight": "Mizoram highest cascading waterfall",
        "image": "/images/karnataka/jog-falls.jpg"
      },
      {
        "name": "Phawngpui (Blue Mountain)",
        "highlight": "Orchid-filled national park peak",
        "image": "/images/weekend-packages/chikmagalur/mullayanagiri.jpg"
      },
      {
        "name": "Aizawl & Solomon Temple",
        "highlight": "Scenic hilltop capital city",
        "image": "/images/weekend-packages/ooty.jpg"
      },
      {
        "name": "Tam Dil Lake",
        "highlight": "Tranquil forest-rimmed lake",
        "image": "/images/weekend-packages/munnar/kundala-lake.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 653,
    "labelY": 461,
    "path": "M650,431 L658,434 L658,438 L666,441 L668,446 L666,469 L661,469 L660,476 L662,490 L657,496 L651,493 L648,495 L639,451 L641,435 L647,437 L650,432 Z"
  },
  {
    "id": "chhattisgarh",
    "name": "Chhattisgarh",
    "region": "Central India",
    "description": "Chitrakote Falls (Niagara of India), Barnawapara sanctuary, Sirpur heritage, and Bhoramdeo Temple.",
    "images": [
      {
        "src": "/images/karnataka/gokak-falls-belagavi.jpg",
        "alt": "Chitrakote Falls"
      },
      {
        "src": "/images/weekend-packages/wayanad/soochipara.jpg",
        "alt": "Tirathgarh Falls"
      }
    ],
    "topPlaces": [
      {
        "name": "Chitrakote Falls",
        "highlight": "Horseshoe-shaped Indravati cascade",
        "image": "/images/karnataka/gokak-falls-belagavi.jpg"
      },
      {
        "name": "Tirathgarh Falls",
        "highlight": "Tiered forest waterfall in Kanger",
        "image": "/images/weekend-packages/wayanad/soochipara.jpg"
      },
      {
        "name": "Bhoramdeo Temple",
        "highlight": "11th-century stone temple heritage",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      },
      {
        "name": "Barnawapara Sanctuary",
        "highlight": "Sal forest wildlife trails",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Sirpur",
        "highlight": "Ancient Buddhist & Hindu excavations",
        "image": "/images/weekend-packages/hampi/lotus-mahal.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 382,
    "labelY": 515,
    "path": "M414,439 L417,439 L429,454 L432,453 L432,465 L436,470 L442,470 L442,472 L438,478 L431,481 L431,486 L420,494 L421,501 L415,510 L417,514 L414,514 L409,520 L399,519 L395,526 L390,527 L391,546 L399,550 L401,554 L398,555 L395,552 L391,554 L385,548 L379,548 L388,579 L376,593 L370,596 L367,609 L357,609 L356,600 L350,598 L350,593 L343,586 L340,587 L342,569 L344,567 L350,569 L354,565 L344,555 L346,549 L342,546 L347,540 L344,519 L349,515 L350,506 L358,487 L372,482 L386,465 L384,458 L375,454 L374,450 L380,447 L389,448 L399,442 L403,442 L405,446 L411,446 L414,440 Z"
  },
  {
    "id": "odisha",
    "name": "Odisha (Puri & Konark)",
    "region": "East India",
    "description": "Puri Jagannath Char Dham, UNESCO Konark Sun Temple, Chilika Lake dolphins, and Bhubaneswar temples.",
    "images": [
      {
        "src": "/images/tour-varanasi.jpg",
        "alt": "Puri Jagannath Temple"
      },
      {
        "src": "/images/weekend-packages/hampi/vijaya-vittala.jpg",
        "alt": "Konark Sun Temple"
      }
    ],
    "topPlaces": [
      {
        "name": "Puri Jagannath Temple",
        "highlight": "Sacred Char Dham coastal shrine",
        "image": "/images/tour-varanasi.jpg"
      },
      {
        "name": "Konark Sun Temple",
        "highlight": "UNESCO 13th-century stone chariot",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      },
      {
        "name": "Chilika Lake",
        "highlight": "Asia largest brackish lagoon & dolphins",
        "image": "/images/weekend-packages/gokarna/honnavar.jpg"
      },
      {
        "name": "Lingaraja & Mukteshwar",
        "highlight": "Kalinga temple city of Bhubaneswar",
        "image": "/images/weekend-packages/tirupati-vellore/tirumala.jpg"
      },
      {
        "name": "Daringbadi",
        "highlight": "Kashmir of Odisha pine hills",
        "image": "/images/weekend-packages/kodaikanal.jpg"
      }
    ],
    "href": "/packages",
    "labelX": 442,
    "labelY": 535,
    "path": "M482,482 L518,503 L518,507 L504,515 L506,533 L494,548 L490,552 L474,557 L470,557 L469,553 L466,554 L460,562 L461,566 L444,576 L440,582 L431,582 L423,573 L416,577 L415,582 L409,584 L409,593 L402,592 L397,596 L394,589 L390,594 L389,603 L383,602 L368,608 L370,595 L375,594 L388,578 L384,558 L380,556 L379,548 L388,549 L390,553 L397,553 L399,556 L401,554 L400,551 L392,548 L391,527 L399,519 L408,520 L417,513 L416,507 L421,500 L422,490 L432,483 L440,487 L459,484 L458,493 L471,493 L478,497 L484,487 L482,483 Z"
  },
  {
    "id": "maharashtra",
    "name": "Maharashtra",
    "region": "West India",
    "description": "Shirdi Sai Baba, Trimbakeshwar Jyotirlinga, Ajanta & Ellora UNESCO caves, Lonavala & Mahabaleshwar.",
    "images": [
      {
        "src": "/images/tour-varanasi.jpg",
        "alt": "Shirdi Sai Baba"
      },
      {
        "src": "/images/weekend-packages/tirupati-vellore/tirumala.jpg",
        "alt": "Trimbakeshwar Jyotirlinga"
      }
    ],
    "topPlaces": [
      {
        "name": "Shirdi Sai Baba",
        "highlight": "Samadhi Mandir, Dwarkamai & Chavadi",
        "image": "/images/tour-varanasi.jpg"
      },
      {
        "name": "Trimbakeshwar Jyotirlinga",
        "highlight": "Sacred Brahmagiri Shiva shrine",
        "image": "/images/weekend-packages/tirupati-vellore/tirumala.jpg"
      },
      {
        "name": "Ajanta & Ellora Caves",
        "highlight": "UNESCO rock-cut monastery & Kailasa",
        "image": "/images/karnataka/badami-caves.jpg"
      },
      {
        "name": "Mahabaleshwar & Panchgani",
        "highlight": "Strawberry hills & Sahyadri valleys",
        "image": "/images/weekend-packages/sakleshpur.jpg"
      },
      {
        "name": "Mumbai Gateway & Marine Drive",
        "highlight": "Financial capital & colonial waterfront",
        "image": "/images/dest-goa.jpg"
      }
    ],
    "href": "/destinations/maharashtra",
    "labelX": 234,
    "labelY": 564,
    "path": "M187,497 L193,497 L195,505 L205,507 L211,512 L232,513 L238,522 L245,519 L254,506 L263,503 L269,504 L267,510 L271,514 L279,514 L289,508 L301,511 L311,505 L328,509 L339,507 L348,514 L343,521 L346,542 L342,546 L345,547 L343,555 L353,562 L353,567 L350,569 L345,567 L340,573 L339,584 L333,584 L330,575 L331,566 L327,562 L312,561 L308,565 L303,558 L290,553 L289,565 L285,570 L277,571 L274,576 L279,582 L269,595 L265,595 L263,591 L261,598 L256,599 L248,611 L243,610 L241,613 L243,621 L233,622 L224,618 L223,631 L217,630 L210,633 L206,630 L197,640 L193,639 L189,642 L192,653 L188,661 L180,666 L168,655 L160,611 L155,599 L153,585 L155,577 L151,576 L153,568 L152,563 L149,562 L149,546 L154,545 L160,549 L166,544 L168,534 L176,534 L179,528 L174,520 L179,512 L187,509 L176,510 L177,501 L186,498 Z"
  },
  {
    "id": "telangana",
    "name": "Telangana (Hyderabad)",
    "region": "South India",
    "description": "Charminar, Golconda Fort, Ramoji Film City, UNESCO Ramappa Temple, and Hussain Sagar.",
    "images": [
      {
        "src": "/images/weekend-packages/gandikota/jama-masjid.jpg",
        "alt": "Charminar & Laad Bazaar"
      },
      {
        "src": "/images/karnataka/chitradurga-fort.jpg",
        "alt": "Golconda Fort"
      }
    ],
    "topPlaces": [
      {
        "name": "Charminar & Laad Bazaar",
        "highlight": "Iconic 1591 four-minaret monument",
        "image": "/images/weekend-packages/gandikota/jama-masjid.jpg"
      },
      {
        "name": "Golconda Fort",
        "highlight": "Acoustic citadel & diamond history",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Ramoji Film City",
        "highlight": "World largest integrated film studio",
        "image": "/images/karnataka/mysore-palace.jpg"
      },
      {
        "name": "Ramappa Temple (UNESCO)",
        "highlight": "13th-century Kakatiya floating-brick art",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      },
      {
        "name": "Hussain Sagar & Birla Mandir",
        "highlight": "Buddha monolith & white marble temple",
        "image": "/images/weekend-packages/tirupati-vellore/golden-temple.jpg"
      }
    ],
    "href": "/routes/bangalore-to-hyderabad",
    "labelX": 307,
    "labelY": 607,
    "path": "M290,553 L305,559 L307,565 L312,561 L328,562 L330,582 L345,586 L349,591 L349,597 L355,600 L357,609 L372,608 L372,610 L368,619 L355,623 L353,627 L347,625 L341,629 L334,629 L331,637 L325,636 L314,640 L312,648 L306,649 L302,654 L297,652 L290,654 L287,658 L275,658 L270,657 L271,647 L266,645 L269,634 L267,623 L272,618 L268,615 L272,608 L269,600 L270,591 L278,582 L274,575 L279,569 L286,570 L290,554 Z"
  },
  {
    "id": "andhra-pradesh",
    "name": "Andhra Pradesh",
    "region": "South-East India",
    "description": "Tirumala Balaji darshan, Gandikota Grand Canyon, Belum Caves, Srisailam Jyotirlinga & Araku Valley.",
    "images": [
      {
        "src": "/images/weekend-packages/tirupati-vellore/tirumala.jpg",
        "alt": "Tirupati & Tirumala"
      },
      {
        "src": "/images/weekend-packages/gandikota.jpg",
        "alt": "Gandikota Canyon"
      }
    ],
    "topPlaces": [
      {
        "name": "Tirupati & Tirumala",
        "highlight": "Sri Venkateswara Swamy & Tiruchanur",
        "image": "/images/weekend-packages/tirupati-vellore/tirumala.jpg"
      },
      {
        "name": "Gandikota Canyon",
        "highlight": "Pennar River gorge & stone fort",
        "image": "/images/weekend-packages/gandikota.jpg"
      },
      {
        "name": "Belum Caves",
        "highlight": "India second-longest natural caves",
        "image": "/images/weekend-packages/gandikota/belum-caves.jpg"
      },
      {
        "name": "Srisailam Jyotirlinga",
        "highlight": "Nallamala forest & Krishna dam",
        "image": "/images/weekend-packages/tirupati-vellore.jpg"
      },
      {
        "name": "Lepakshi & Horsley Hills",
        "highlight": "Hanging pillar & eucalyptus hills",
        "image": "/images/weekend-packages/lepakshi-adiyogi.jpg"
      }
    ],
    "href": "/destinations/andhra-pradesh",
    "labelX": 329,
    "labelY": 662,
    "path": "M447,574 L450,576 L438,589 L437,594 L424,600 L413,613 L394,624 L388,631 L388,639 L379,645 L364,646 L361,656 L355,661 L349,658 L338,664 L333,676 L336,693 L334,703 L337,712 L337,715 L334,716 L335,722 L325,727 L319,725 L313,731 L299,731 L294,741 L289,742 L286,737 L294,732 L295,726 L292,724 L291,717 L285,718 L280,708 L277,708 L274,713 L267,714 L265,704 L269,701 L267,699 L255,700 L251,694 L252,682 L257,682 L259,679 L256,669 L258,658 L285,658 L290,653 L302,654 L304,650 L313,647 L314,640 L325,636 L330,638 L335,628 L341,631 L345,625 L352,627 L367,619 L374,607 L382,602 L390,601 L392,590 L395,590 L398,595 L400,592 L408,594 L410,583 L414,582 L419,575 L424,575 L434,583 L438,583 L446,575 Z"
  },
  {
    "id": "karnataka",
    "name": "Karnataka",
    "region": "South India",
    "description": "One State, Many Worlds\u2014Mysuru Palace, Hampi UNESCO ruins, Coorg coffee hills, Gokarna beaches, Jog Falls & Badami.",
    "images": [
      {
        "src": "/images/karnataka/mysore-palace.jpg",
        "alt": "Mysore Palace"
      },
      {
        "src": "/images/weekend-packages/hampi.jpg",
        "alt": "Hampi (Vijayanagara)"
      }
    ],
    "topPlaces": [
      {
        "name": "Mysore Palace",
        "highlight": "Royal Wodeyar palace & Dasara grandeur",
        "image": "/images/karnataka/mysore-palace.jpg"
      },
      {
        "name": "Hampi (Vijayanagara)",
        "highlight": "UNESCO Stone Chariot & boulder ruins",
        "image": "/images/weekend-packages/hampi.jpg"
      },
      {
        "name": "Coorg (Kodagu)",
        "highlight": "Coffee estates, Abbey Falls & Dubare",
        "image": "/images/weekend-packages/coorg.jpg"
      },
      {
        "name": "Chikkamagaluru",
        "highlight": "Mullayanagiri Peak & Jhari Falls",
        "image": "/images/weekend-packages/chikmagalur.jpg"
      },
      {
        "name": "Gokarna & Murudeshwara",
        "highlight": "Om Beach trails & Arabian Sea coast",
        "image": "/images/weekend-packages/gokarna.jpg"
      },
      {
        "name": "Jog Falls (Shivamogga)",
        "highlight": "Iconic 4-stream Western Ghats waterfall",
        "image": "/images/karnataka/jog-falls.jpg"
      },
      {
        "name": "Badami & Pattadakal",
        "highlight": "6th-century Chalukya rock-cut caves",
        "image": "/images/karnataka/badami-caves.jpg"
      },
      {
        "name": "Bengaluru",
        "highlight": "Vidhana Soudha, Lalbagh & Bannerghatta",
        "image": "/images/karnataka/vidhana-soudha.jpg"
      }
    ],
    "href": "/destinations/karnataka",
    "labelX": 234,
    "labelY": 689,
    "path": "M262,592 L269,596 L272,603 L268,615 L273,619 L267,624 L269,635 L265,643 L270,647 L270,655 L269,657 L261,656 L257,660 L258,680 L250,682 L250,691 L256,701 L269,700 L265,706 L256,707 L257,713 L263,711 L270,715 L278,708 L286,718 L291,717 L294,729 L292,735 L279,736 L271,744 L268,752 L274,755 L273,760 L265,766 L246,769 L220,756 L210,744 L203,741 L198,715 L192,704 L191,695 L185,688 L188,681 L186,662 L189,661 L189,656 L193,651 L189,645 L192,639 L196,640 L205,630 L210,633 L223,632 L224,619 L242,622 L244,620 L241,618 L242,611 L247,611 L252,607 L254,602 L261,598 L262,593 Z"
  },
  {
    "id": "tamil-nadu",
    "name": "Tamil Nadu & Pondicherry",
    "region": "South India",
    "description": "Nilgiri hill stations Ooty & Kodaikanal, French colonial Pondicherry, Madurai Meenakshi & Rameswaram.",
    "images": [
      {
        "src": "/images/weekend-packages/ooty.jpg",
        "alt": "Ooty & Coonoor"
      },
      {
        "src": "/images/weekend-packages/kodaikanal.jpg",
        "alt": "Kodaikanal"
      }
    ],
    "topPlaces": [
      {
        "name": "Ooty & Coonoor",
        "highlight": "Botanical gardens & Nilgiri toy train",
        "image": "/images/weekend-packages/ooty.jpg"
      },
      {
        "name": "Kodaikanal",
        "highlight": "Kodai Lake, Pillar Rocks & pine forests",
        "image": "/images/weekend-packages/kodaikanal.jpg"
      },
      {
        "name": "Pondicherry",
        "highlight": "White Town French Quarter & Auroville",
        "image": "/images/weekend-packages/pondicherry.jpg"
      },
      {
        "name": "Rameswaram & Madurai",
        "highlight": "Ramanathaswamy & Meenakshi temples",
        "image": "/images/weekend-packages/tirupati-vellore/golden-temple.jpg"
      },
      {
        "name": "Yercaud",
        "highlight": "Shevaroy Hills & Emerald Lake",
        "image": "/images/weekend-packages/yercaud.jpg"
      },
      {
        "name": "Mahabalipuram",
        "highlight": "UNESCO Shore Temple & rock reliefs",
        "image": "/images/weekend-packages/pondicherry/mahabalipuram.jpg"
      }
    ],
    "href": "/destinations/tamil-nadu",
    "labelX": 291,
    "labelY": 784,
    "path": "M334,722 L339,722 L336,746 L328,759 L322,760 L327,775 L325,786 L328,789 L328,802 L319,801 L312,806 L312,811 L304,823 L306,828 L287,835 L281,853 L271,858 L261,856 L260,852 L263,847 L261,834 L266,821 L262,821 L261,805 L252,803 L250,795 L252,789 L247,786 L248,781 L243,780 L244,776 L237,770 L240,767 L250,770 L255,766 L265,766 L275,757 L269,754 L268,750 L277,736 L285,737 L291,743 L297,736 L297,732 L311,732 L318,725 L325,727 L333,723 Z"
  },
  {
    "id": "kerala",
    "name": "Kerala",
    "region": "South India",
    "description": "God Own Country\u2014Alleppey houseboat backwaters, Munnar tea valleys, Wayanad rainforests & Thekkady.",
    "images": [
      {
        "src": "/images/dest-kerala.jpg",
        "alt": "Alleppey Backwaters"
      },
      {
        "src": "/images/tour-munnar.jpg",
        "alt": "Munnar Tea Valleys"
      }
    ],
    "topPlaces": [
      {
        "name": "Alleppey Backwaters",
        "highlight": "Traditional wooden houseboat cruises",
        "image": "/images/dest-kerala.jpg"
      },
      {
        "name": "Munnar Tea Valleys",
        "highlight": "Eravikulam, Mattupetty & Top Station",
        "image": "/images/tour-munnar.jpg"
      },
      {
        "name": "Wayanad",
        "highlight": "Edakkal Caves, Soochipara & Banasura",
        "image": "/images/weekend-packages/wayanad.jpg"
      },
      {
        "name": "Thekkady (Periyar)",
        "highlight": "Wildlife boat safari & spice gardens",
        "image": "/images/weekend-packages/thekkady.jpg"
      },
      {
        "name": "Fort Kochi",
        "highlight": "Chinese fishing nets & colonial heritage",
        "image": "/images/dest-kerala.jpg"
      }
    ],
    "href": "/destinations/kerala",
    "labelX": 242,
    "labelY": 800,
    "path": "M205,742 L211,744 L222,757 L241,765 L241,768 L236,771 L243,774 L243,780 L248,780 L247,785 L252,790 L251,802 L254,805 L260,803 L261,819 L265,821 L265,827 L260,836 L263,845 L260,853 L256,852 L246,839 L247,836 L240,826 L242,818 L226,779 L220,767 L210,756 L205,743 Z"
  }
];
