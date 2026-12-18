export interface DistrictPlace {
  name: string;
  highlight: string;
  image: string;
}

export interface KarnatakaDistrict {
  id: string;
  name: string;
  tagline: string;
  description: string;
  images: [
    { src: string; alt: string },
    { src: string; alt: string }
  ];
  attractions: string[];
  topPlaces: DistrictPlace[];
  href: string;
  labelX: number;
  labelY: number;
  path: string;
}

export const KARNATAKA_DISTRICTS: KarnatakaDistrict[] = [
  {
    "id": "bidar",
    "name": "Bidar",
    "tagline": "Deccan Forts, Bidriware & Guru Nanak Jhira",
    "description": "Discover 15th-century Bahmani heritage at Bidar Fort, Rangin Mahal, Chaubara, and the sacred Guru Nanak Jhira Sahib.",
    "images": [
      {
        "src": "/images/karnataka/bidar-fort.jpg",
        "alt": "Bidar Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/lotus-mahal.jpg",
        "alt": "Bidar Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Bidar Fort",
      "Guru Nanak Jhira",
      "Bahmani Tombs",
      "Bidriware Craft"
    ],
    "href": "/destinations/karnataka",
    "labelX": 468,
    "labelY": 82,
    "path": "M487,11 L489,11 L490,19 L494,19 L492,26 L486,28 L488,31 L497,31 L503,38 L506,38 L510,32 L520,34 L516,49 L521,52 L521,61 L510,68 L524,74 L528,82 L522,93 L518,93 L515,98 L507,101 L507,107 L513,111 L513,115 L500,119 L502,124 L500,134 L482,133 L475,128 L461,127 L455,119 L450,122 L435,119 L435,125 L431,129 L414,123 L406,124 L404,120 L396,125 L398,105 L403,106 L408,102 L400,90 L410,93 L427,84 L425,76 L429,57 L427,51 L436,48 L439,53 L444,49 L446,55 L451,56 L455,53 L454,48 L459,38 L468,33 L466,29 L470,25 L470,18 L478,14 L483,16 L486,12 Z",
    "topPlaces": [
      {
        "name": "Bidar Fort & Rangeen Mahal",
        "highlight": "Bahmani fort with Persian tilework.",
        "image": "/images/karnataka/bidar-fort.jpg"
      },
      {
        "name": "Gurudwara Nanak Jhira",
        "highlight": "Sacred Sikh shrine & natural spring.",
        "image": "/images/karnataka/bidar-fort.jpg"
      },
      {
        "name": "Bahmani Tombs (Ashtoor)",
        "highlight": "Grand domed royal mausoleums.",
        "image": "/images/karnataka/gol-gumbaz.jpg"
      },
      {
        "name": "Chaubara Clock Tower",
        "highlight": "Historic cylindrical city landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      }
    ]
  },
  {
    "id": "kalaburagi",
    "name": "Kalaburagi",
    "tagline": "Bahmani Citadel, Haft Gumbaz & Sharana Basaveshwara",
    "description": "Explore Kalaburagi Fort, the iconic Jama Masjid with 15th-century domes, Haft Gumbaz, and revered spiritual landmarks.",
    "images": [
      {
        "src": "/images/karnataka/bidar-fort.jpg",
        "alt": "Kalaburagi Karnataka tourism landmark 1"
      },
      {
        "src": "/images/karnataka/gol-gumbaz.jpg",
        "alt": "Kalaburagi Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Kalaburagi Fort",
      "Haft Gumbaz",
      "Khwaja Banda Nawaz",
      "Buddha Vihar"
    ],
    "href": "/destinations/karnataka",
    "labelX": 417,
    "labelY": 179,
    "path": "M373,107 L376,107 L378,115 L382,107 L386,108 L397,125 L404,120 L407,126 L414,123 L418,126 L426,126 L429,130 L436,123 L435,120 L444,120 L446,123 L456,120 L464,128 L474,128 L484,134 L502,135 L507,139 L518,139 L531,146 L531,150 L526,148 L521,151 L520,155 L509,157 L508,168 L498,169 L497,182 L490,187 L490,192 L487,194 L492,203 L503,206 L504,223 L499,227 L469,224 L459,231 L449,230 L436,238 L418,234 L410,244 L389,250 L369,249 L357,254 L345,253 L346,250 L354,248 L345,245 L346,242 L359,245 L361,243 L358,236 L363,232 L357,227 L352,228 L359,218 L358,208 L355,205 L351,206 L350,197 L345,190 L340,194 L329,196 L318,189 L314,181 L309,180 L306,169 L311,164 L315,164 L321,173 L322,166 L331,164 L338,171 L345,167 L348,173 L355,165 L348,162 L350,155 L343,153 L350,146 L350,141 L344,136 L344,131 L352,130 L360,121 L364,121 L366,114 L370,113 L373,108 Z",
    "topPlaces": [
      {
        "name": "Kalaburagi Fort",
        "highlight": "Must-visit Kalaburagi heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/bidar-fort.jpg"
      },
      {
        "name": "Haft Gumbaz",
        "highlight": "Must-visit Kalaburagi heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/gol-gumbaz.jpg"
      },
      {
        "name": "Khwaja Banda Nawaz",
        "highlight": "Must-visit Kalaburagi heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/bidar-fort.jpg"
      },
      {
        "name": "Buddha Vihar",
        "highlight": "Must-visit Kalaburagi heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/gol-gumbaz.jpg"
      }
    ]
  },
  {
    "id": "vijayapura",
    "name": "Vijayapura",
    "tagline": "Gol Gumbaz Whispering Gallery & Ibrahim Rauza",
    "description": "Marvel at the world-famous Gol Gumbaz dome, Ibrahim Rauza, Bara Kaman, and Adil Shahi architectural splendor.",
    "images": [
      {
        "src": "/images/karnataka/gol-gumbaz.jpg",
        "alt": "Vijayapura Karnataka tourism landmark 1"
      },
      {
        "src": "/images/karnataka/badami-caves.jpg",
        "alt": "Vijayapura Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Gol Gumbaz",
      "Ibrahim Rauza",
      "Bara Kaman",
      "Alamatti Dam"
    ],
    "href": "/destinations/karnataka",
    "labelX": 288,
    "labelY": 248,
    "path": "M246,150 L250,151 L253,159 L261,158 L266,164 L271,158 L277,161 L282,159 L282,167 L285,171 L304,166 L308,178 L318,188 L329,196 L345,191 L349,196 L350,207 L354,205 L357,207 L358,218 L351,227 L362,231 L362,234 L357,237 L361,244 L352,241 L345,243 L353,247 L345,252 L357,255 L355,260 L360,261 L350,272 L354,281 L356,299 L353,302 L345,302 L338,309 L337,322 L343,323 L344,326 L343,332 L334,342 L311,338 L302,333 L302,327 L298,322 L279,317 L271,312 L261,313 L239,297 L230,302 L227,294 L218,301 L214,301 L217,288 L222,283 L216,263 L223,257 L216,251 L210,251 L212,239 L201,235 L201,225 L210,219 L215,222 L221,220 L225,226 L228,222 L232,223 L235,217 L239,217 L247,224 L249,222 L247,209 L251,204 L243,194 L249,184 L249,178 L243,175 L241,167 L236,163 L245,151 Z",
    "topPlaces": [
      {
        "name": "Gol Gumbaz",
        "highlight": "World-famous Whispering Gallery & giant dome.",
        "image": "/images/karnataka/gol-gumbaz.jpg"
      },
      {
        "name": "Ibrahim Rauza",
        "highlight": "Symmetrical Adil Shahi mausoleum & gardens.",
        "image": "/images/karnataka/gol-gumbaz.jpg"
      },
      {
        "name": "Bara Kaman",
        "highlight": "Unfinished twelve-arched royal monument.",
        "image": "/images/karnataka/bidar-fort.jpg"
      },
      {
        "name": "Alamatti Dam",
        "highlight": "Krishna River reservoir & rock gardens.",
        "image": "/images/karnataka/badami-caves.jpg"
      }
    ]
  },
  {
    "id": "belagavi",
    "name": "Belagavi",
    "tagline": "Kittur Rani Channamma Heritage & Gokak Falls",
    "description": "Belagavi, a city with a rich historical and cultural heritage. Renowned for Kittur Rani Channamma, Belagavi Fort, Gokak Falls, and Jamboti forest.",
    "images": [
      {
        "src": "/images/karnataka/gokak-falls-belagavi.jpg",
        "alt": "Belagavi Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/dandeli/syntheri-rocks.jpg",
        "alt": "Belagavi Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Belagavi Fort",
      "Gokak Falls",
      "Kittur Fort",
      "Jamboti Forest"
    ],
    "href": "/destinations/karnataka",
    "labelX": 128,
    "labelY": 344,
    "path": "M155,223 L161,227 L168,224 L168,229 L180,236 L182,241 L194,235 L196,233 L194,224 L199,224 L201,225 L200,235 L211,239 L205,258 L195,258 L191,262 L190,273 L180,271 L175,275 L173,285 L154,284 L150,289 L159,299 L165,300 L158,309 L160,315 L173,315 L175,322 L187,323 L186,330 L194,333 L195,346 L199,344 L207,347 L214,346 L216,351 L213,357 L216,361 L213,373 L216,381 L215,387 L208,384 L204,389 L198,388 L197,401 L191,401 L193,404 L191,413 L187,413 L184,408 L180,413 L167,410 L164,417 L161,417 L161,410 L157,409 L146,416 L128,417 L128,425 L122,429 L123,436 L113,436 L112,448 L108,450 L95,452 L88,446 L71,447 L60,431 L46,425 L47,411 L36,404 L32,405 L32,399 L40,393 L46,397 L49,393 L54,395 L64,389 L64,383 L69,383 L67,371 L73,366 L78,355 L75,351 L68,354 L65,354 L65,351 L72,345 L79,347 L82,345 L83,326 L80,323 L73,323 L67,317 L60,319 L58,307 L63,301 L59,298 L60,292 L55,291 L55,286 L61,277 L65,283 L78,267 L89,269 L95,279 L108,271 L107,265 L111,258 L132,250 L143,251 L142,236 L151,232 L146,224 L151,226 L154,224 Z",
    "topPlaces": [
      {
        "name": "Gokak Falls",
        "highlight": "Horseshoe waterfall & hanging suspension bridge.",
        "image": "/images/karnataka/gokak-falls-belagavi.jpg"
      },
      {
        "name": "Belagavi Fort & Kamal Basti",
        "highlight": "Historic fort with 10th-century Jain temple.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Kittur Fort",
        "highlight": "Monument to brave Queen Kittur Channamma.",
        "image": "/images/karnataka/bidar-fort.jpg"
      },
      {
        "name": "Jamboti & Chorla Ghat",
        "highlight": "Misty Western Ghats forest & waterfalls.",
        "image": "/images/weekend-packages/dandeli/syntheri-rocks.jpg"
      }
    ]
  },
  {
    "id": "yadgir",
    "name": "Yadgir",
    "tagline": "Yadgir Hill Fort & Krishna River Landscapes",
    "description": "Home to the scenic Yadgir Fort overlooking granite boulders, Sleeping Buddha hill, and tranquil Krishna basin temples.",
    "images": [
      {
        "src": "/images/karnataka/chitradurga-fort.jpg",
        "alt": "Yadgir Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/hemakuta.jpg",
        "alt": "Yadgir Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Yadgir Fort",
      "Sleeping Buddha",
      "Chintanalli",
      "Krishna River"
    ],
    "href": "/destinations/karnataka",
    "labelX": 424,
    "labelY": 271,
    "path": "M468,225 L491,229 L500,228 L501,231 L497,236 L503,250 L495,258 L501,261 L501,264 L494,269 L503,270 L500,281 L493,283 L494,289 L490,290 L486,296 L470,296 L474,307 L461,304 L455,297 L443,291 L436,292 L436,287 L431,284 L427,293 L417,293 L411,303 L398,304 L388,312 L370,318 L361,324 L355,324 L344,330 L345,325 L338,323 L338,309 L343,304 L353,303 L357,299 L355,280 L351,271 L360,262 L357,260 L358,253 L365,250 L389,250 L397,246 L406,246 L418,235 L435,239 L447,231 L459,232 L467,226 Z",
    "topPlaces": [
      {
        "name": "Yadgir Fort",
        "highlight": "Must-visit Yadgir heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Sleeping Buddha",
        "highlight": "Must-visit Yadgir heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      },
      {
        "name": "Chintanalli",
        "highlight": "Must-visit Yadgir heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Krishna River",
        "highlight": "Must-visit Yadgir heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      }
    ]
  },
  {
    "id": "bagalkot",
    "name": "Bagalkot (Badami)",
    "tagline": "Chalukya Rock-Cut Caves, Aihole & Pattadakal",
    "description": "Home to 6th-century Chalukya marvels\u2014Badami red sandstone cave temples, UNESCO-listed Pattadakal, and Aihole.",
    "images": [
      {
        "src": "/images/karnataka/badami-caves.jpg",
        "alt": "Bagalkot (Badami) Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/vijaya-vittala.jpg",
        "alt": "Bagalkot (Badami) Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Badami Caves",
      "Pattadakal",
      "Aihole",
      "Agastya Lake"
    ],
    "href": "/routes/bangalore-to-hampi-badami",
    "labelX": 241,
    "labelY": 331,
    "path": "M207,252 L217,252 L222,256 L222,260 L216,264 L221,284 L216,288 L213,297 L215,302 L225,295 L228,295 L231,303 L234,299 L241,298 L263,314 L274,313 L281,318 L297,321 L305,335 L312,339 L326,341 L331,354 L337,356 L337,367 L341,374 L336,373 L334,377 L331,377 L325,372 L317,379 L310,380 L305,378 L306,364 L301,362 L292,364 L290,384 L285,383 L280,374 L265,375 L261,379 L270,380 L270,384 L263,389 L225,388 L222,381 L218,383 L215,378 L217,362 L214,356 L218,353 L215,346 L205,346 L202,343 L194,345 L195,335 L186,331 L187,325 L184,322 L174,321 L175,316 L171,314 L159,315 L160,306 L166,299 L158,298 L151,289 L154,285 L172,286 L177,273 L190,273 L192,260 L203,259 L207,253 Z",
    "topPlaces": [
      {
        "name": "Badami Cave Temples",
        "highlight": "6th-century Chalukya red sandstone caves.",
        "image": "/images/karnataka/badami-caves.jpg"
      },
      {
        "name": "Agastya Lake & Bhutanatha",
        "highlight": "Cliffside sandstone shrines by serene lake.",
        "image": "/images/karnataka/badami-caves.jpg"
      },
      {
        "name": "Pattadakal UNESCO",
        "highlight": "9th-century Chalukya coronation temple complex.",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      },
      {
        "name": "Aihole Temple Complex",
        "highlight": "Cradle of Indian temple architecture.",
        "image": "/images/weekend-packages/hampi/lotus-mahal.jpg"
      }
    ]
  },
  {
    "id": "raichur",
    "name": "Raichur",
    "tagline": "Raichur Fort, Tungabhadra Doab & Maski",
    "description": "Historic fortresses between the Krishna and Tungabhadra rivers, featuring Ek Minar Ki Masjid and ancient Ashokan edicts at Maski.",
    "images": [
      {
        "src": "/images/karnataka/bidar-fort.jpg",
        "alt": "Raichur Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/hemakuta.jpg",
        "alt": "Raichur Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Raichur Fort",
      "Maski Ashoka Edict",
      "Hatti",
      "Naradagadde"
    ],
    "href": "/destinations/karnataka",
    "labelX": 418,
    "labelY": 352,
    "path": "M430,286 L436,287 L435,291 L439,294 L444,292 L449,297 L458,299 L464,306 L492,314 L506,313 L518,318 L519,322 L504,328 L507,332 L503,338 L503,346 L506,348 L504,363 L508,376 L467,372 L448,377 L411,421 L410,430 L405,434 L398,427 L388,424 L390,418 L387,415 L378,416 L370,406 L360,404 L360,399 L355,393 L358,386 L353,380 L347,383 L345,378 L342,380 L336,378 L336,374 L341,373 L338,369 L336,355 L340,352 L335,348 L329,350 L327,342 L333,343 L339,334 L344,334 L347,328 L355,324 L361,324 L370,318 L380,316 L397,305 L411,303 L415,295 L426,294 L430,287 Z",
    "topPlaces": [
      {
        "name": "Raichur Fort",
        "highlight": "Must-visit Raichur heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/bidar-fort.jpg"
      },
      {
        "name": "Maski Ashoka Edict",
        "highlight": "Must-visit Raichur heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      },
      {
        "name": "Hatti",
        "highlight": "Must-visit Raichur heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/bidar-fort.jpg"
      },
      {
        "name": "Naradagadde",
        "highlight": "Must-visit Raichur heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      }
    ]
  },
  {
    "id": "koppal",
    "name": "Koppal",
    "tagline": "Anjanadri Hill, Anegundi & Kinhal Craft",
    "description": "Gateway to Anegundi and Anjanadri Hill\u2014revered birthplace of Lord Hanuman\u2014along the northern banks of the Tungabhadra.",
    "images": [
      {
        "src": "/images/weekend-packages/hampi.jpg",
        "alt": "Koppal Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/hemakuta.jpg",
        "alt": "Koppal Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Anjanadri Hill",
      "Anegundi",
      "Koppal Fort",
      "Sanapur Lake"
    ],
    "href": "/packages/hampi-unesco-heritage-tour",
    "labelX": 324,
    "labelY": 428,
    "path": "M293,364 L305,364 L303,375 L310,380 L316,379 L321,373 L328,373 L339,380 L345,378 L347,383 L354,381 L356,383 L354,392 L359,403 L370,407 L378,417 L389,417 L386,423 L393,428 L400,428 L403,433 L409,434 L410,438 L394,441 L390,446 L383,447 L364,459 L344,464 L330,481 L325,481 L323,477 L318,476 L300,488 L287,488 L280,478 L277,465 L280,456 L273,445 L267,442 L267,437 L274,433 L276,424 L280,420 L276,406 L282,402 L288,412 L296,415 L298,413 L292,408 L299,405 L302,400 L291,394 L282,394 L271,385 L269,380 L262,379 L262,376 L282,375 L283,380 L290,384 L293,380 L293,365 Z",
    "topPlaces": [
      {
        "name": "Anjanadri Hill",
        "highlight": "Must-visit Koppal heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi.jpg"
      },
      {
        "name": "Anegundi",
        "highlight": "Must-visit Koppal heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      },
      {
        "name": "Koppal Fort",
        "highlight": "Must-visit Koppal heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi.jpg"
      },
      {
        "name": "Sanapur Lake",
        "highlight": "Must-visit Koppal heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      }
    ]
  },
  {
    "id": "gadag",
    "name": "Gadag",
    "tagline": "Trikuteshwara Temple, Lakkundi & Magadi Bird Sanctuary",
    "description": "Renowned for ornate Kalyani Chalukya stepwells and temples in Lakkundi, Dambal, and winter migratory birds at Magadi.",
    "images": [
      {
        "src": "/images/karnataka/badami-caves.jpg",
        "alt": "Gadag Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/vijaya-vittala.jpg",
        "alt": "Gadag Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Lakkundi",
      "Trikuteshwara",
      "Dambal",
      "Magadi Birds"
    ],
    "href": "/destinations/karnataka",
    "labelX": 246,
    "labelY": 446,
    "path": "M220,382 L223,382 L226,388 L259,390 L263,389 L266,384 L271,384 L279,392 L293,395 L301,400 L300,404 L291,408 L293,413 L284,408 L282,401 L275,407 L279,421 L274,427 L273,434 L267,437 L266,441 L279,455 L276,465 L279,477 L286,488 L277,492 L276,502 L259,510 L255,519 L250,518 L250,515 L241,507 L233,511 L225,493 L222,494 L218,504 L214,504 L212,498 L209,483 L210,467 L217,461 L218,453 L225,451 L224,434 L229,430 L230,423 L236,416 L229,413 L228,405 L202,414 L197,407 L193,406 L192,401 L198,401 L198,388 L203,390 L206,385 L212,384 L214,394 L217,391 L217,384 L220,383 Z",
    "topPlaces": [
      {
        "name": "Lakkundi",
        "highlight": "Must-visit Gadag heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/badami-caves.jpg"
      },
      {
        "name": "Trikuteshwara",
        "highlight": "Must-visit Gadag heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      },
      {
        "name": "Dambal",
        "highlight": "Must-visit Gadag heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/badami-caves.jpg"
      },
      {
        "name": "Magadi Birds",
        "highlight": "Must-visit Gadag heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      }
    ]
  },
  {
    "id": "ballari",
    "name": "Ballari",
    "tagline": "Ballari Fort, Sandur Hills & Mineral Heritage",
    "description": "Anchored by the twin-hill Ballari Fort and lush Sandur valley surrounded by historic shrines and Kumaraswamy Temple.",
    "images": [
      {
        "src": "/images/karnataka/chitradurga-fort.jpg",
        "alt": "Ballari Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi.jpg",
        "alt": "Ballari Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Ballari Fort",
      "Sandur Valley",
      "Kumaraswamy Temple",
      "Daroji Sloth Bear"
    ],
    "href": "/destinations/karnataka",
    "labelX": 406,
    "labelY": 472,
    "path": "M438,390 L445,391 L450,415 L441,416 L439,419 L439,438 L432,436 L428,438 L439,451 L442,463 L450,463 L456,473 L454,478 L458,483 L458,489 L451,504 L444,510 L440,506 L429,509 L425,504 L418,506 L404,496 L401,499 L401,509 L397,511 L395,506 L389,511 L394,516 L393,521 L388,520 L386,525 L376,529 L359,528 L348,512 L350,501 L355,503 L358,501 L357,495 L351,491 L349,481 L351,473 L364,481 L372,479 L377,481 L380,474 L368,474 L366,471 L370,454 L388,447 L394,441 L408,439 L411,436 L413,419 L437,391 Z",
    "topPlaces": [
      {
        "name": "Ballari Fort",
        "highlight": "Must-visit Ballari heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Sandur Valley",
        "highlight": "Must-visit Ballari heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi.jpg"
      },
      {
        "name": "Kumaraswamy Temple",
        "highlight": "Must-visit Ballari heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Daroji Sloth Bear",
        "highlight": "Must-visit Ballari heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi.jpg"
      }
    ]
  },
  {
    "id": "dharwad",
    "name": "Dharwad & Hubballi",
    "tagline": "Unkal Lake, Chandramouleshwara & Hindustani Music",
    "description": "Cultural and educational twin-city hub known for Nrupatunga Betta, 900-year-old Chandramouleshwara Temple, and Dharwad Peda.",
    "images": [
      {
        "src": "/images/karnataka/gokak-falls-belagavi.jpg",
        "alt": "Dharwad & Hubballi Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/gokarna/honnavar.jpg",
        "alt": "Dharwad & Hubballi Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Unkal Lake",
      "Nrupatunga Betta",
      "Chandramouleshwara",
      "Sadhanakeri"
    ],
    "href": "/destinations/karnataka",
    "labelX": 173,
    "labelY": 449,
    "path": "M225,406 L227,406 L227,413 L235,417 L229,424 L228,431 L223,433 L224,451 L217,453 L216,462 L209,468 L208,482 L211,494 L202,495 L196,482 L188,488 L177,489 L169,481 L164,491 L157,496 L135,498 L133,491 L129,490 L125,484 L132,478 L138,466 L127,456 L126,451 L113,445 L113,437 L120,438 L123,435 L123,428 L129,424 L128,419 L137,416 L146,417 L156,410 L160,411 L162,418 L167,411 L178,414 L185,409 L190,414 L194,408 L198,408 L205,415 L224,407 Z",
    "topPlaces": [
      {
        "name": "Unkal Lake",
        "highlight": "Must-visit Dharwad & Hubballi heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/gokak-falls-belagavi.jpg"
      },
      {
        "name": "Nrupatunga Betta",
        "highlight": "Must-visit Dharwad & Hubballi heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/gokarna/honnavar.jpg"
      },
      {
        "name": "Chandramouleshwara",
        "highlight": "Must-visit Dharwad & Hubballi heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/gokak-falls-belagavi.jpg"
      },
      {
        "name": "Sadhanakeri",
        "highlight": "Must-visit Dharwad & Hubballi heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/gokarna/honnavar.jpg"
      }
    ]
  },
  {
    "id": "uttara-kannada",
    "name": "Uttara Kannada (Gokarna & Dandeli)",
    "tagline": "Om Beach, Kali River Rafting & Western Ghats",
    "description": "Where Sahyadri rainforests meet the Arabian Sea\u2014Gokarna sacred beaches, Murudeshwara, Dandeli rafting, and Yana Rocks.",
    "images": [
      {
        "src": "/images/weekend-packages/gokarna.jpg",
        "alt": "Uttara Kannada (Gokarna & Dandeli) Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/dandeli.jpg",
        "alt": "Uttara Kannada (Gokarna & Dandeli) Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Gokarna Beaches",
      "Murudeshwara",
      "Dandeli Rafting",
      "Yana Caves"
    ],
    "href": "/packages/gokarna-beach-trek-murudeshwara",
    "labelX": 94,
    "labelY": 535,
    "path": "M48,429 L58,430 L74,448 L88,446 L97,453 L111,448 L126,451 L127,456 L137,465 L137,470 L125,486 L132,491 L136,499 L160,497 L159,508 L162,517 L157,520 L157,531 L160,538 L151,547 L154,556 L151,564 L153,580 L147,581 L147,573 L144,571 L134,577 L135,584 L129,587 L139,594 L138,598 L142,602 L142,605 L135,609 L137,614 L135,619 L119,620 L112,615 L107,615 L105,618 L109,628 L95,626 L92,629 L97,634 L96,643 L99,647 L95,661 L86,661 L79,651 L69,620 L68,609 L57,582 L57,579 L62,583 L63,580 L57,571 L54,575 L50,571 L49,565 L57,563 L48,562 L48,553 L41,543 L32,545 L25,537 L28,531 L20,522 L22,516 L27,517 L31,512 L38,514 L42,511 L49,498 L48,486 L52,477 L44,470 L44,466 L53,465 L54,456 L48,449 L46,439 L48,430 Z",
    "topPlaces": [
      {
        "name": "Om Beach & Kudle Beach",
        "highlight": "Iconic crescent beaches & coastal cliff trek.",
        "image": "/images/weekend-packages/gokarna.jpg"
      },
      {
        "name": "Murudeshwara Temple",
        "highlight": "2nd tallest Shiva statue overlooking Arabian Sea.",
        "image": "/images/weekend-packages/gokarna/murudeshwara.jpg"
      },
      {
        "name": "Dandeli Kali River",
        "highlight": "White-water rafting & jungle safaris.",
        "image": "/images/weekend-packages/dandeli/kali-rafting.jpg"
      },
      {
        "name": "Honnavar Mangroves",
        "highlight": "Backwater boating & hanging boardwalk.",
        "image": "/images/weekend-packages/gokarna/honnavar.jpg"
      },
      {
        "name": "Syntheri Rocks & Yana",
        "highlight": "Dramatic limestone monoliths in rainforest.",
        "image": "/images/weekend-packages/dandeli/syntheri-rocks.jpg"
      }
    ]
  },
  {
    "id": "vijayanagara",
    "name": "Vijayanagara (Hampi)",
    "tagline": "UNESCO Stone Chariot, Vittala Temple & Boulders",
    "description": "Step into the 14th-century Vijayanagara capital\u2014home to the iconic Stone Chariot, Virupaksha Temple, and golden boulder sunsets.",
    "images": [
      {
        "src": "/images/weekend-packages/hampi.jpg",
        "alt": "Vijayanagara (Hampi) Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/vijaya-vittala.jpg",
        "alt": "Vijayanagara (Hampi) Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Vijaya Vittala",
      "Virupaksha Temple",
      "Lotus Mahal",
      "Matanga Hill"
    ],
    "href": "/packages/hampi-unesco-heritage-tour",
    "labelX": 316,
    "labelY": 526,
    "path": "M366,457 L368,460 L365,471 L368,475 L380,475 L380,478 L363,480 L350,472 L350,477 L346,478 L350,483 L350,490 L356,494 L357,502 L349,501 L346,508 L348,515 L362,530 L374,530 L389,524 L389,528 L396,535 L385,544 L376,560 L376,567 L368,574 L353,570 L338,555 L328,554 L322,559 L315,552 L306,550 L302,556 L306,565 L302,572 L302,579 L294,580 L284,578 L275,567 L263,561 L261,556 L255,555 L255,548 L249,551 L251,543 L244,539 L244,535 L248,529 L254,527 L251,524 L245,524 L245,518 L254,520 L259,509 L276,502 L276,493 L285,489 L299,489 L308,481 L313,481 L318,477 L323,477 L326,482 L329,482 L338,470 L343,469 L343,465 L365,458 Z",
    "topPlaces": [
      {
        "name": "Vijaya Vittala Temple",
        "highlight": "UNESCO Stone Chariot & musical pillars.",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      },
      {
        "name": "Virupaksha Temple",
        "highlight": "7th-century living temple on Tungabhadra banks.",
        "image": "/images/weekend-packages/hampi.jpg"
      },
      {
        "name": "Hemakuta Hill",
        "highlight": "Golden sunrise & sunset boulder monuments.",
        "image": "/images/weekend-packages/hampi/hemakuta.jpg"
      },
      {
        "name": "Lotus Mahal & Elephant Stables",
        "highlight": "Indo-Islamic royal enclosure architecture.",
        "image": "/images/weekend-packages/hampi/lotus-mahal.jpg"
      }
    ]
  },
  {
    "id": "haveri",
    "name": "Haveri",
    "tagline": "Siddhesvara Temple, Ranebennur Sanctuary & Bankapura",
    "description": "Heartland of Kannada poetry and Chalukya architecture, featuring Bankapura Peacock Sanctuary and Galageshwara.",
    "images": [
      {
        "src": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
        "alt": "Haveri Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/lotus-mahal.jpg",
        "alt": "Haveri Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Bankapura Sanctuary",
      "Siddhesvara Temple",
      "Ranebennur",
      "Utsav Rock Garden"
    ],
    "href": "/destinations/karnataka",
    "labelX": 207,
    "labelY": 543,
    "path": "M168,482 L178,490 L185,490 L197,483 L202,495 L210,496 L216,505 L221,502 L225,494 L232,510 L244,508 L249,513 L249,517 L243,521 L247,525 L252,525 L253,528 L248,529 L243,538 L250,542 L248,550 L250,552 L256,549 L255,555 L262,557 L262,571 L259,577 L252,582 L251,588 L247,583 L240,589 L234,610 L224,612 L217,601 L214,604 L205,601 L201,597 L203,590 L198,588 L198,584 L191,577 L186,577 L190,572 L188,568 L181,569 L177,566 L179,562 L177,560 L155,557 L153,546 L161,537 L158,532 L158,519 L163,516 L159,494 L163,492 L167,483 Z",
    "topPlaces": [
      {
        "name": "Bankapura Sanctuary",
        "highlight": "Must-visit Haveri heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Siddhesvara Temple",
        "highlight": "Must-visit Haveri heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/lotus-mahal.jpg"
      },
      {
        "name": "Ranebennur",
        "highlight": "Must-visit Haveri heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Utsav Rock Garden",
        "highlight": "Must-visit Haveri heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/lotus-mahal.jpg"
      }
    ]
  },
  {
    "id": "chitradurga",
    "name": "Chitradurga",
    "tagline": "Seven-Tiered Kallina Kote Fort & Vanivilas Sagar",
    "description": "Famous for the dramatic boulder-built Chitradurga Fort, Onake Obavva legends, and the scenic Vanivilas Sagar Dam.",
    "images": [
      {
        "src": "/images/karnataka/chitradurga-fort.jpg",
        "alt": "Chitradurga Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/hemakuta.jpg",
        "alt": "Chitradurga Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Chitradurga Fort",
      "Chandravalli Caves",
      "Vanivilas Dam",
      "Jogimatti"
    ],
    "href": "/routes/bangalore-to-hampi-badami",
    "labelX": 374,
    "labelY": 632,
    "path": "M393,507 L396,507 L398,514 L414,519 L411,539 L403,544 L404,553 L398,566 L402,576 L409,578 L415,588 L418,585 L428,586 L424,597 L420,597 L414,603 L415,607 L424,611 L422,618 L425,621 L439,621 L444,626 L448,624 L453,609 L463,611 L472,608 L476,616 L483,618 L488,629 L485,632 L486,637 L481,640 L489,639 L489,641 L480,651 L486,653 L486,658 L493,661 L489,666 L492,672 L482,670 L484,665 L477,653 L452,655 L448,650 L437,649 L435,630 L425,629 L417,634 L419,637 L424,637 L424,643 L413,654 L407,656 L409,661 L405,668 L393,672 L398,679 L399,686 L396,690 L392,690 L390,686 L388,688 L386,701 L383,701 L379,694 L373,695 L371,702 L362,708 L360,714 L336,718 L333,713 L327,712 L326,706 L317,695 L311,694 L311,685 L304,681 L303,675 L294,670 L295,664 L300,661 L297,656 L298,644 L294,635 L300,628 L299,622 L306,617 L308,607 L313,602 L312,590 L325,591 L331,597 L342,591 L351,591 L377,565 L377,558 L386,542 L397,536 L388,524 L388,521 L391,522 L395,518 L389,513 L392,508 Z",
    "topPlaces": [
      {
        "name": "Chitradurga Fort",
        "highlight": "Seven-tiered boulder hill fortress.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Chandravalli Caves",
        "highlight": "Prehistoric rock shelters & temple.",
        "image": "/images/weekend-packages/gandikota/belum-caves.jpg"
      },
      {
        "name": "Vanivilas Sagar Dam",
        "highlight": "Scenic Vedavati river reservoir.",
        "image": "/images/weekend-packages/munnar/kundala-lake.jpg"
      },
      {
        "name": "Jogimatti Forest",
        "highlight": "Hilltop forest reserve & windmills.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      }
    ]
  },
  {
    "id": "davanagere",
    "name": "Davanagere",
    "tagline": "Shanti Sagara Lake, Harihar & Benne Dosa",
    "description": "Central Karnataka hub famed for Asia-sized Sulekere (Shanti Sagara) lake, Harihareswara Temple, and iconic Benne Dosa.",
    "images": [
      {
        "src": "/images/karnataka/chitradurga-fort.jpg",
        "alt": "Davanagere Karnataka tourism landmark 1"
      },
      {
        "src": "/images/karnataka/jog-falls.jpg",
        "alt": "Davanagere Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Shanti Sagara",
      "Harihareswara",
      "Kondajji",
      "Kunduvada Lake"
    ],
    "href": "/destinations/karnataka",
    "labelX": 281,
    "labelY": 609,
    "path": "M304,552 L316,553 L323,560 L325,556 L339,556 L347,561 L353,570 L365,574 L366,577 L354,589 L343,590 L335,596 L330,596 L319,589 L311,592 L312,603 L307,609 L306,617 L298,623 L299,630 L293,636 L297,642 L295,654 L300,660 L293,667 L292,672 L284,677 L284,680 L272,681 L264,664 L264,654 L258,649 L258,640 L250,639 L224,645 L218,637 L209,638 L208,631 L211,626 L220,626 L220,617 L224,613 L237,608 L235,603 L238,600 L238,593 L245,583 L249,588 L252,586 L252,581 L262,571 L262,562 L274,566 L287,579 L300,580 L307,567 L303,558 L304,553 Z",
    "topPlaces": [
      {
        "name": "Shanti Sagara",
        "highlight": "Must-visit Davanagere heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Harihareswara",
        "highlight": "Must-visit Davanagere heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/jog-falls.jpg"
      },
      {
        "name": "Kondajji",
        "highlight": "Must-visit Davanagere heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Kunduvada Lake",
        "highlight": "Must-visit Davanagere heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/jog-falls.jpg"
      }
    ]
  },
  {
    "id": "shivamogga",
    "name": "Shivamogga",
    "tagline": "Jog Falls, Agumbe Rainforest & Lion Safari",
    "description": "Gateway to Malnad featuring majestic Jog Falls, misty Agumbe sunset point, Sakrebailu Elephant Camp, and Kodachadri.",
    "images": [
      {
        "src": "/images/karnataka/jog-falls.jpg",
        "alt": "Shivamogga Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg",
        "alt": "Shivamogga Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Jog Falls",
      "Agumbe",
      "Sakrebailu Camp",
      "Kodachadri"
    ],
    "href": "/destinations/karnataka",
    "labelX": 177,
    "labelY": 646,
    "path": "M155,558 L163,558 L168,562 L178,561 L176,566 L182,570 L187,567 L189,569 L187,576 L193,577 L198,583 L198,588 L202,590 L200,597 L212,605 L218,602 L223,614 L218,620 L219,627 L213,625 L208,630 L207,634 L210,638 L219,638 L224,645 L234,642 L242,643 L247,640 L259,641 L258,649 L263,654 L263,662 L270,678 L270,682 L265,681 L258,686 L241,688 L238,695 L233,695 L231,687 L224,693 L217,690 L207,696 L201,696 L203,704 L200,709 L186,714 L181,714 L177,710 L176,720 L163,731 L160,731 L151,719 L149,698 L136,685 L133,674 L115,663 L106,664 L99,656 L98,636 L93,630 L94,627 L109,630 L107,616 L115,617 L120,621 L136,618 L138,614 L135,609 L145,605 L139,599 L139,594 L130,589 L130,586 L136,584 L133,577 L137,577 L142,572 L145,572 L147,582 L154,578 L152,573 L154,559 Z",
    "topPlaces": [
      {
        "name": "Jog Falls",
        "highlight": "India iconic four-cascade plunge waterfall.",
        "image": "/images/karnataka/jog-falls.jpg"
      },
      {
        "name": "Agumbe Rainforest",
        "highlight": "Cherrapunji of the South & sunset point.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      },
      {
        "name": "Sakrebailu Elephant Camp",
        "highlight": "Forest riverside elephant camp.",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Kodachadri Peak",
        "highlight": "Jeep trail & trek in Mookambika Reserve.",
        "image": "/images/weekend-packages/chikmagalur/mullayanagiri.jpg"
      }
    ]
  },
  {
    "id": "tumakuru",
    "name": "Tumakuru",
    "tagline": "Devarayanadurga, Siddaganga & Madhugiri Monolith",
    "description": "Just 70 km from Bangalore\u2014explore Devarayanadurga hills, Namada Chilume, Pavagada Fort, and Asia-famed Madhugiri monolith.",
    "images": [
      {
        "src": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg",
        "alt": "Tumakuru Karnataka tourism landmark 1"
      },
      {
        "src": "/images/karnataka/chitradurga-fort.jpg",
        "alt": "Tumakuru Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Devarayanadurga",
      "Madhugiri Fort",
      "Siddaganga Mutt",
      "Jayamangali"
    ],
    "href": "/local-trips",
    "labelX": 416,
    "labelY": 741,
    "path": "M416,649 L421,649 L429,655 L430,661 L438,666 L428,682 L432,695 L435,689 L440,695 L444,690 L456,690 L454,680 L450,679 L455,675 L454,669 L458,669 L460,676 L465,672 L469,680 L474,677 L479,682 L482,679 L493,680 L492,685 L497,685 L497,697 L494,701 L486,703 L483,708 L481,716 L485,719 L486,729 L479,737 L482,741 L479,753 L470,759 L463,758 L461,764 L455,767 L454,776 L450,775 L439,788 L439,796 L443,799 L442,804 L450,804 L451,815 L445,820 L449,823 L450,831 L450,836 L447,838 L420,833 L415,827 L414,820 L410,817 L411,813 L396,798 L386,798 L383,795 L380,801 L376,801 L374,799 L377,791 L375,789 L357,790 L354,788 L354,783 L343,772 L339,772 L337,751 L341,751 L350,738 L346,726 L340,723 L338,718 L359,715 L372,700 L373,695 L380,694 L386,700 L388,688 L391,687 L395,691 L400,685 L393,672 L405,669 L405,664 L410,660 L408,655 L412,655 L415,650 Z",
    "topPlaces": [
      {
        "name": "Devarayanadurga",
        "highlight": "Must-visit Tumakuru heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      },
      {
        "name": "Madhugiri Fort",
        "highlight": "Must-visit Tumakuru heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      },
      {
        "name": "Siddaganga Mutt",
        "highlight": "Must-visit Tumakuru heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      },
      {
        "name": "Jayamangali",
        "highlight": "Must-visit Tumakuru heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chitradurga-fort.jpg"
      }
    ]
  },
  {
    "id": "udupi",
    "name": "Udupi",
    "tagline": "Sri Krishna Matha, Malpe Beach & St. Mary Island",
    "description": "Coastal spiritual gem offering Udupi Sri Krishna Temple, Malpe golden sands, St. Mary Island basalt columns, and Kaup Lighthouse.",
    "images": [
      {
        "src": "/images/karnataka/st-marys-island-udupi.jpg",
        "alt": "Udupi Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/gokarna/honnavar.jpg",
        "alt": "Udupi Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Udupi Krishna Temple",
      "Malpe Beach",
      "St. Mary Island",
      "Kaup Lighthouse"
    ],
    "href": "/routes/bangalore-to-mangalore-udupi",
    "labelX": 127,
    "labelY": 728,
    "path": "M97,657 L100,657 L106,665 L116,664 L131,672 L134,682 L147,694 L150,707 L149,716 L165,735 L163,745 L155,750 L164,759 L173,774 L156,786 L149,782 L142,782 L138,778 L135,783 L129,781 L123,788 L112,788 L111,786 L103,755 L103,736 L107,731 L102,730 L98,706 L112,707 L95,701 L94,677 L87,664 L87,662 L94,662 L97,658 Z",
    "topPlaces": [
      {
        "name": "St. Mary Island",
        "highlight": "Unique hexagonal basalt rock formations.",
        "image": "/images/karnataka/st-marys-island-udupi.jpg"
      },
      {
        "name": "Udupi Sri Krishna Matha",
        "highlight": "Revered 13th-century temple & cuisine hub.",
        "image": "/images/weekend-packages/tirupati-vellore/tiruchanur.jpg"
      },
      {
        "name": "Malpe & Kaup Beach",
        "highlight": "Golden sands, lighthouse & water sports.",
        "image": "/images/weekend-packages/gokarna/paradise-beach.jpg"
      },
      {
        "name": "Kollur Mookambika",
        "highlight": "Sacred Western Ghats Shakti shrine.",
        "image": "/images/weekend-packages/gokarna/honnavar.jpg"
      }
    ]
  },
  {
    "id": "chikkaballapur",
    "name": "Chikkaballapur",
    "tagline": "Nandi Hills Sunrise, Skandagiri & Adiyogi",
    "description": "Bangalore favourite sunrise belt featuring Nandi Hills, Skandagiri night trek, Gudibande Fort, and the 112-ft Adiyogi statue.",
    "images": [
      {
        "src": "/images/weekend-packages/lepakshi-adiyogi/adiyogi-statue.jpg",
        "alt": "Chikkaballapur Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg",
        "alt": "Chikkaballapur Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Nandi Hills",
      "Skandagiri Trek",
      "Adiyogi Statue",
      "Bhoga Nandeeshwara"
    ],
    "href": "/local-trips/nandi-hills-sunrise-trip",
    "labelX": 548,
    "labelY": 718,
    "path": "M567,664 L570,664 L570,669 L564,677 L564,682 L566,684 L572,676 L579,677 L581,674 L590,676 L591,689 L587,694 L592,702 L585,704 L588,709 L596,707 L598,712 L602,712 L599,719 L601,722 L606,718 L611,718 L611,721 L591,737 L590,748 L580,763 L553,764 L547,769 L544,765 L546,756 L540,751 L528,753 L526,748 L517,746 L516,740 L510,741 L507,738 L501,741 L487,733 L486,721 L482,715 L486,703 L496,703 L500,699 L505,701 L506,694 L509,696 L517,694 L520,697 L521,690 L527,689 L533,696 L533,686 L540,686 L543,680 L549,677 L547,666 L556,667 L561,672 L566,665 Z",
    "topPlaces": [
      {
        "name": "Nandi Hills",
        "highlight": "Must-visit Chikkaballapur heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/lepakshi-adiyogi/adiyogi-statue.jpg"
      },
      {
        "name": "Skandagiri Trek",
        "highlight": "Must-visit Chikkaballapur heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      },
      {
        "name": "Adiyogi Statue",
        "highlight": "Must-visit Chikkaballapur heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/lepakshi-adiyogi/adiyogi-statue.jpg"
      },
      {
        "name": "Bhoga Nandeeshwara",
        "highlight": "Must-visit Chikkaballapur heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      }
    ]
  },
  {
    "id": "chikkamagaluru",
    "name": "Chikkamagaluru",
    "tagline": "Mullayanagiri Peak, Coffee Estates & Jhari Falls",
    "description": "Birthplace of Indian coffee\u2014trek Karnataka highest peak Mullayanagiri, ride to Jhari Falls, and unwind in Baba Budangiri.",
    "images": [
      {
        "src": "/images/weekend-packages/chikmagalur.jpg",
        "alt": "Chikkamagaluru Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/chikmagalur/jhari-falls.jpg",
        "alt": "Chikkamagaluru Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Mullayanagiri",
      "Baba Budangiri",
      "Jhari Falls",
      "Kudremukh"
    ],
    "href": "/packages/chikmagalur-mullayanagiri-tour",
    "labelX": 242,
    "labelY": 733,
    "path": "M292,672 L302,674 L303,680 L310,684 L310,692 L322,699 L329,714 L335,714 L338,721 L337,726 L331,724 L328,728 L321,727 L319,732 L309,733 L306,743 L299,745 L294,743 L289,750 L292,754 L292,764 L284,762 L266,764 L260,761 L258,768 L249,772 L246,789 L249,797 L235,796 L224,813 L221,810 L217,789 L201,781 L199,774 L191,772 L185,780 L175,779 L165,760 L158,755 L157,748 L164,744 L165,728 L177,719 L177,712 L182,715 L189,712 L194,713 L203,705 L201,697 L211,692 L224,693 L231,689 L236,696 L240,693 L240,689 L257,687 L262,683 L279,683 L285,679 L285,676 L292,673 Z",
    "topPlaces": [
      {
        "name": "Mullayanagiri Peak",
        "highlight": "Highest peak in Karnataka at 1,930 meters.",
        "image": "/images/weekend-packages/chikmagalur/mullayanagiri.jpg"
      },
      {
        "name": "Jhari Waterfalls",
        "highlight": "Buttermilk falls reached via scenic 4x4 jeep trail.",
        "image": "/images/weekend-packages/chikmagalur/jhari-falls.jpg"
      },
      {
        "name": "Baba Budangiri",
        "highlight": "Misty mountain range & sacred shrine.",
        "image": "/images/weekend-packages/chikmagalur/baba-budangiri.jpg"
      },
      {
        "name": "Hirekolale Lake",
        "highlight": "Mirror-still lake framed by Western Ghats.",
        "image": "/images/weekend-packages/chikmagalur.jpg"
      },
      {
        "name": "Kudremukh National Park",
        "highlight": "Rolling green shola grasslands & trekking.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      }
    ]
  },
  {
    "id": "kolar",
    "name": "Kolar",
    "tagline": "Kotilingeshwara, Antharagange Caves & Someshwara",
    "description": "Known for the million-linga Kotilingeshwara Temple, volcanic boulder caves of Antharagange, and Bangaru Tirupati.",
    "images": [
      {
        "src": "/images/karnataka/chamundi-hills-mysuru.jpg",
        "alt": "Kolar Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/vijaya-vittala.jpg",
        "alt": "Kolar Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Antharagange",
      "Kotilingeshwara",
      "Someshwara Temple",
      "Kolaramma"
    ],
    "href": "/destinations/karnataka",
    "labelX": 604,
    "labelY": 783,
    "path": "M613,718 L630,718 L626,741 L628,746 L625,749 L629,751 L627,755 L642,758 L648,764 L655,760 L653,776 L655,779 L649,784 L647,794 L639,800 L640,807 L634,813 L638,815 L636,819 L624,813 L619,819 L618,827 L612,823 L609,826 L609,836 L606,839 L592,835 L580,824 L575,831 L576,835 L573,835 L566,827 L563,827 L561,822 L553,823 L558,799 L567,796 L566,793 L561,794 L561,791 L569,785 L569,770 L567,768 L560,770 L556,767 L550,772 L549,768 L552,765 L579,763 L590,748 L593,735 L613,719 Z",
    "topPlaces": [
      {
        "name": "Antharagange",
        "highlight": "Must-visit Kolar heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chamundi-hills-mysuru.jpg"
      },
      {
        "name": "Kotilingeshwara",
        "highlight": "Must-visit Kolar heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      },
      {
        "name": "Someshwara Temple",
        "highlight": "Must-visit Kolar heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/chamundi-hills-mysuru.jpg"
      },
      {
        "name": "Kolaramma",
        "highlight": "Must-visit Kolar heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/vijaya-vittala.jpg"
      }
    ]
  },
  {
    "id": "hassan",
    "name": "Hassan (Belur & Sakleshpur)",
    "tagline": "UNESCO Hoysala Temples & Sakleshpur Ghats",
    "description": "Where Hoysala stone artistry meets misty Western Ghats\u2014Belur, Halebidu, Shravanabelagola, and Sakleshpur Manjarabad Fort.",
    "images": [
      {
        "src": "/images/weekend-packages/sakleshpur.jpg",
        "alt": "Hassan (Belur & Sakleshpur) Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/hampi/lotus-mahal.jpg",
        "alt": "Hassan (Belur & Sakleshpur) Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Belur & Halebidu",
      "Shravanabelagola",
      "Sakleshpur",
      "Bisle Ghat"
    ],
    "href": "/weekend-packages/sakleshpur",
    "labelX": 301,
    "labelY": 801,
    "path": "M338,724 L345,725 L349,736 L345,747 L335,751 L338,772 L343,772 L358,791 L376,791 L373,798 L379,805 L370,814 L368,822 L361,825 L356,834 L353,834 L342,821 L339,827 L331,830 L336,853 L320,853 L315,860 L315,865 L308,862 L304,871 L285,861 L278,863 L277,850 L282,845 L276,840 L276,835 L280,830 L273,825 L266,827 L267,834 L264,839 L267,849 L256,845 L251,849 L246,849 L242,845 L232,846 L231,843 L237,840 L231,830 L233,821 L230,818 L223,818 L223,814 L230,807 L233,798 L249,797 L247,792 L249,771 L256,769 L260,762 L268,765 L274,762 L292,764 L293,755 L290,749 L293,744 L304,744 L311,732 L317,733 L320,728 L327,729 L330,725 L336,727 L338,725 Z",
    "topPlaces": [
      {
        "name": "Belur & Halebidu",
        "highlight": "Must-visit Hassan heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur.jpg"
      },
      {
        "name": "Shravanabelagola",
        "highlight": "Must-visit Hassan heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/lotus-mahal.jpg"
      },
      {
        "name": "Sakleshpur",
        "highlight": "Must-visit Hassan heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur.jpg"
      },
      {
        "name": "Bisle Ghat",
        "highlight": "Must-visit Hassan heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/hampi/lotus-mahal.jpg"
      }
    ]
  },
  {
    "id": "bengaluru-rural",
    "name": "Bengaluru Rural",
    "tagline": "Nandi Foothills, Savandurga Border & Devanahalli",
    "description": "Green outskirts around Kempegowda Airport\u2014home to Devanahalli Fort, Grover Vineyards, and Makalidurga hill treks.",
    "images": [
      {
        "src": "/images/karnataka/lalbagh-bengaluru.jpg",
        "alt": "Bengaluru Rural Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/sakleshpur/coffee-hills.jpg",
        "alt": "Bengaluru Rural Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Devanahalli Fort",
      "Makalidurga",
      "Grover Vineyards",
      "Nelamangala"
    ],
    "href": "/local-trips",
    "labelX": 509,
    "labelY": 771,
    "path": "M485,733 L502,742 L507,738 L512,742 L516,741 L519,748 L525,748 L530,754 L541,752 L545,755 L543,764 L551,772 L555,768 L558,768 L559,771 L568,768 L568,787 L560,792 L565,797 L557,800 L552,823 L546,815 L537,811 L543,803 L543,792 L538,786 L538,781 L531,776 L516,775 L512,770 L503,772 L501,768 L497,778 L490,782 L492,791 L485,795 L485,804 L477,804 L471,790 L455,787 L448,778 L449,775 L455,774 L455,768 L461,764 L462,759 L468,760 L480,752 L484,743 L481,737 L484,734 Z",
    "topPlaces": [
      {
        "name": "Devanahalli Fort",
        "highlight": "Must-visit Bengaluru Rural heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/lalbagh-bengaluru.jpg"
      },
      {
        "name": "Makalidurga",
        "highlight": "Must-visit Bengaluru Rural heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur/coffee-hills.jpg"
      },
      {
        "name": "Grover Vineyards",
        "highlight": "Must-visit Bengaluru Rural heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/lalbagh-bengaluru.jpg"
      },
      {
        "name": "Nelamangala",
        "highlight": "Must-visit Bengaluru Rural heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur/coffee-hills.jpg"
      }
    ]
  },
  {
    "id": "bengaluru",
    "name": "Bengaluru Urban",
    "tagline": "Garden City, Vidhana Soudha & Fleet Hub",
    "description": "Karnataka capital and starting hub for Khushi Tours And Travels\u2014explore Lalbagh, Cubbon Park, and Bannerghatta National Park.",
    "images": [
      {
        "src": "/images/karnataka/vidhana-soudha.jpg",
        "alt": "Bengaluru Urban Karnataka tourism landmark 1"
      },
      {
        "src": "/images/karnataka/lalbagh-bengaluru.jpg",
        "alt": "Bengaluru Urban Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Vidhana Soudha",
      "Lalbagh",
      "Bannerghatta Safari",
      "Cubbon Park"
    ],
    "href": "/fleet",
    "labelX": 516,
    "labelY": 810,
    "path": "M500,769 L503,769 L504,772 L514,771 L518,776 L535,778 L541,790 L542,804 L535,810 L548,817 L549,825 L543,828 L544,839 L536,852 L526,853 L519,849 L517,842 L512,844 L511,840 L501,839 L500,831 L494,830 L490,823 L482,820 L479,805 L487,802 L486,795 L493,790 L491,781 L498,777 L499,770 Z",
    "topPlaces": [
      {
        "name": "Vidhana Soudha",
        "highlight": "Iconic Neo-Dravidian granite state legislature.",
        "image": "/images/karnataka/vidhana-soudha.jpg"
      },
      {
        "name": "Lalbagh Botanical Garden",
        "highlight": "Historic Glass House & century-old trees.",
        "image": "/images/karnataka/lalbagh-bengaluru.jpg"
      },
      {
        "name": "Bannerghatta National Park",
        "highlight": "Lion, tiger safari & Butterfly Park.",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Cubbon Park & Bangalore Palace",
        "highlight": "Green lung & Tudor-style royal palace.",
        "image": "/images/karnataka/vidhana-soudha.jpg"
      }
    ]
  },
  {
    "id": "dakshina-kannada",
    "name": "Dakshina Kannada (Mangalore)",
    "tagline": "Dharmasthala, Kukke Subramanya & Tannirbhavi",
    "description": "Coastal Karnataka temple and beach corridor linking Dharmasthala, Kukke Subramanya, Panambur Beach, and Mangalore cuisine.",
    "images": [
      {
        "src": "/images/karnataka/st-marys-island-udupi.jpg",
        "alt": "Dakshina Kannada (Mangalore) Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/gokarna/murudeshwara.jpg",
        "alt": "Dakshina Kannada (Mangalore) Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Dharmasthala",
      "Kukke Subramanya",
      "Panambur Beach",
      "Kadri Temple"
    ],
    "href": "/routes/bangalore-to-mangalore-udupi",
    "labelX": 179,
    "labelY": 821,
    "path": "M189,773 L198,773 L202,782 L216,788 L221,816 L225,820 L231,819 L230,829 L236,841 L230,844 L234,847 L236,865 L230,870 L225,868 L220,873 L216,872 L208,876 L208,870 L205,867 L191,877 L181,866 L181,862 L188,860 L184,856 L180,855 L172,860 L170,854 L162,854 L162,849 L165,847 L155,842 L153,847 L149,848 L150,841 L141,836 L143,829 L130,833 L122,831 L115,808 L113,789 L121,789 L127,782 L134,784 L137,779 L150,783 L154,787 L171,776 L174,776 L178,782 L182,782 L188,774 Z",
    "topPlaces": [
      {
        "name": "Dharmasthala",
        "highlight": "Must-visit Dakshina Kannada heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/st-marys-island-udupi.jpg"
      },
      {
        "name": "Kukke Subramanya",
        "highlight": "Must-visit Dakshina Kannada heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/gokarna/murudeshwara.jpg"
      },
      {
        "name": "Panambur Beach",
        "highlight": "Must-visit Dakshina Kannada heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/st-marys-island-udupi.jpg"
      },
      {
        "name": "Kadri Temple",
        "highlight": "Must-visit Dakshina Kannada heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/gokarna/murudeshwara.jpg"
      }
    ]
  },
  {
    "id": "ramanagara",
    "name": "Ramanagara",
    "tagline": "Ramadevara Betta, Savandurga & Janapada Loka",
    "description": "Granite hillocks 50 km from Bangalore\u2014famous for Savandurga monolith, Manchanabele Dam, Channapatna toys, and Sangama.",
    "images": [
      {
        "src": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg",
        "alt": "Ramanagara Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/dandeli/syntheri-rocks.jpg",
        "alt": "Ramanagara Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Savandurga Trek",
      "Ramadevara Betta",
      "Janapada Loka",
      "Mekedatu"
    ],
    "href": "/local-trips/savandurga-monolith-trek",
    "labelX": 478,
    "labelY": 852,
    "path": "M447,778 L456,788 L472,792 L481,819 L492,824 L495,830 L499,830 L501,840 L508,839 L514,845 L518,843 L512,877 L514,880 L520,880 L519,893 L506,909 L480,913 L474,909 L477,897 L470,892 L469,884 L462,881 L461,877 L457,880 L448,880 L447,857 L442,852 L440,840 L450,835 L450,823 L445,819 L452,813 L449,810 L450,805 L447,802 L443,803 L439,795 L440,786 L447,779 Z",
    "topPlaces": [
      {
        "name": "Savandurga Trek",
        "highlight": "Must-visit Ramanagara heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      },
      {
        "name": "Ramadevara Betta",
        "highlight": "Must-visit Ramanagara heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/dandeli/syntheri-rocks.jpg"
      },
      {
        "name": "Janapada Loka",
        "highlight": "Must-visit Ramanagara heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg"
      },
      {
        "name": "Mekedatu",
        "highlight": "Must-visit Ramanagara heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/dandeli/syntheri-rocks.jpg"
      }
    ]
  },
  {
    "id": "mandya",
    "name": "Mandya",
    "tagline": "KRS Brindavan Gardens, Ranganathittu & Shivanasamudra",
    "description": "Sugar-bowl of Karnataka along the Cauvery\u2014explore Ranganathittu Bird Sanctuary, Srirangapatna, Melukote, and Brindavan Gardens.",
    "images": [
      {
        "src": "/images/karnataka/mysore-palace.jpg",
        "alt": "Mandya Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/coorg/namdroling.jpg",
        "alt": "Mandya Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Brindavan Gardens",
      "Srirangapatna",
      "Ranganathittu",
      "Melukote"
    ],
    "href": "/packages/mysore-royal-heritage-tour",
    "labelX": 399,
    "labelY": 859,
    "path": "M382,796 L401,802 L410,812 L409,815 L419,832 L440,838 L439,845 L441,851 L446,855 L448,866 L447,880 L460,879 L467,882 L469,891 L476,895 L474,906 L456,906 L451,908 L446,915 L431,915 L427,906 L428,901 L425,899 L418,902 L421,894 L415,888 L398,895 L394,905 L385,899 L382,892 L372,897 L362,894 L367,889 L353,881 L338,862 L337,846 L333,842 L334,836 L331,830 L345,823 L353,835 L357,834 L358,827 L368,822 L382,797 Z",
    "topPlaces": [
      {
        "name": "Brindavan Gardens",
        "highlight": "Must-visit Mandya heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/mysore-palace.jpg"
      },
      {
        "name": "Srirangapatna",
        "highlight": "Must-visit Mandya heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/coorg/namdroling.jpg"
      },
      {
        "name": "Ranganathittu",
        "highlight": "Must-visit Mandya heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/mysore-palace.jpg"
      },
      {
        "name": "Melukote",
        "highlight": "Must-visit Mandya heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/coorg/namdroling.jpg"
      }
    ]
  },
  {
    "id": "kodagu",
    "name": "Kodagu (Coorg)",
    "tagline": "Scotland of India \u2014 Coffee, Abbey Falls & Dubare",
    "description": "Misty hills carpeted with coffee and cardamom, Abbey Falls, Dubare Elephant Camp, Raja Seat, and Bylakuppe Golden Temple.",
    "images": [
      {
        "src": "/images/weekend-packages/coorg.jpg",
        "alt": "Kodagu (Coorg) Karnataka tourism landmark 1"
      },
      {
        "src": "/images/weekend-packages/coorg/abbey-falls.jpg",
        "alt": "Kodagu (Coorg) Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Abbey Falls",
      "Dubare Camp",
      "Raja Seat",
      "Golden Temple"
    ],
    "href": "/packages/coorg-coffee-estates-tour",
    "labelX": 255,
    "labelY": 900,
    "path": "M268,825 L279,828 L275,839 L281,846 L276,852 L277,863 L282,865 L277,882 L271,886 L270,890 L284,898 L289,911 L296,913 L306,925 L310,937 L310,943 L303,949 L285,957 L261,953 L257,948 L254,935 L244,934 L240,930 L235,930 L231,924 L223,922 L214,907 L201,900 L199,890 L194,887 L194,880 L202,877 L203,869 L207,869 L207,875 L210,878 L215,873 L219,874 L224,870 L233,869 L237,863 L235,847 L243,846 L246,850 L250,850 L253,846 L258,846 L265,850 L268,847 L265,841 L267,826 Z",
    "topPlaces": [
      {
        "name": "Abbey Falls",
        "highlight": "Iconic cascade amidst spice and coffee estates.",
        "image": "/images/weekend-packages/coorg/abbey-falls.jpg"
      },
      {
        "name": "Namdroling Golden Temple",
        "highlight": "Grand Tibetan monastery in Bylakuppe.",
        "image": "/images/weekend-packages/coorg/namdroling.jpg"
      },
      {
        "name": "Dubare Elephant Camp",
        "highlight": "Cauvery riverfront elephant interaction & rafting.",
        "image": "/images/weekend-packages/coorg.jpg"
      },
      {
        "name": "Raja Seat",
        "highlight": "Mist-kissed valley sunset viewpoint in Madikeri.",
        "image": "/images/weekend-packages/coorg/coffee-estate.jpg"
      },
      {
        "name": "Talacauvery & Bhagamandala",
        "highlight": "Sacred origin of the River Cauvery.",
        "image": "/images/weekend-packages/sakleshpur/bisle-ghat.jpg"
      }
    ]
  },
  {
    "id": "mysuru",
    "name": "Mysuru",
    "tagline": "City of Palaces, Chamundi Hills & Dasara Grandeur",
    "description": "Experience the royal grandeur of the City of Palaces! Mysuru is famous for Mysore Palace, Chamundi Hills, Dasara festival, and heritage cuisine.",
    "images": [
      {
        "src": "/images/karnataka/chamundi-hills-mysuru.jpg",
        "alt": "Mysuru Karnataka tourism landmark 1"
      },
      {
        "src": "/images/karnataka/mysore-palace.jpg",
        "alt": "Mysuru Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Mysore Palace",
      "Chamundi Hills",
      "Mysore Zoo",
      "Karanji Lake"
    ],
    "href": "/packages/mysore-royal-heritage-tour",
    "labelX": 348,
    "labelY": 917,
    "path": "M319,854 L336,855 L337,861 L344,867 L347,875 L366,888 L362,894 L368,898 L375,893 L380,893 L390,904 L394,905 L396,896 L399,894 L408,889 L419,890 L420,897 L417,900 L420,903 L426,900 L428,912 L432,916 L444,916 L443,923 L436,925 L436,934 L426,930 L420,936 L408,935 L406,940 L414,945 L412,950 L406,949 L397,953 L392,947 L369,953 L361,966 L354,966 L350,974 L341,979 L341,983 L330,984 L323,974 L317,975 L314,969 L301,967 L302,949 L311,940 L308,928 L294,911 L289,910 L285,900 L271,891 L272,885 L278,881 L286,864 L305,872 L307,864 L316,865 L318,855 Z",
    "topPlaces": [
      {
        "name": "Mysore Palace (Amba Vilas)",
        "highlight": "Indo-Saracenic royal palace famous for evening illumination.",
        "image": "/images/karnataka/mysore-palace.jpg"
      },
      {
        "name": "Chamundi Hills",
        "highlight": "1,000m sacred hilltop temple & panoramic city views.",
        "image": "/images/karnataka/chamundi-hills-mysuru.jpg"
      },
      {
        "name": "Mysuru Zoo",
        "highlight": "One of India oldest and finest zoological parks.",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Karanji Lake & Butterfly Park",
        "highlight": "Serene nature park with walk-through aviary.",
        "image": "/images/weekend-packages/ooty/botanical-garden.jpg"
      },
      {
        "name": "St. Philomena Cathedral",
        "highlight": "Neo-Gothic twin-spired landmark church.",
        "image": "/images/karnataka/mysore-palace.jpg"
      }
    ]
  },
  {
    "id": "chamarajanagar",
    "name": "Chamarajanagar (Bandipur)",
    "tagline": "Bandipur Tiger Reserve, BR Hills & Shivanasamudra",
    "description": "Southernmost wildlife corridor of Karnataka\u2014home to Bandipur National Park, Biligiriranga (BR) Hills, and Gopalaswamy Betta.",
    "images": [
      {
        "src": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
        "alt": "Chamarajanagar (Bandipur) Karnataka tourism landmark 1"
      },
      {
        "src": "/images/karnataka/jog-falls.jpg",
        "alt": "Chamarajanagar (Bandipur) Karnataka tourism landmark 2"
      }
    ],
    "attractions": [
      "Bandipur Safari",
      "BR Hills",
      "Gopalaswamy Betta",
      "Male Mahadeshwara"
    ],
    "href": "/packages/kabini-wildlife-safari-retreat",
    "labelX": 440,
    "labelY": 956,
    "path": "M455,907 L473,907 L481,914 L491,913 L498,922 L518,922 L528,925 L533,929 L533,941 L523,958 L508,959 L497,965 L493,981 L466,976 L448,980 L444,983 L445,988 L442,988 L428,974 L424,979 L417,978 L408,990 L405,1008 L372,1007 L360,990 L351,995 L345,994 L346,985 L342,983 L342,978 L349,975 L354,966 L359,967 L369,953 L391,948 L397,953 L405,949 L410,951 L415,946 L407,941 L407,936 L417,938 L425,931 L435,935 L437,925 L441,925 L449,909 L454,908 Z",
    "topPlaces": [
      {
        "name": "Bandipur Safari",
        "highlight": "Must-visit Chamarajanagar heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "BR Hills",
        "highlight": "Must-visit Chamarajanagar heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/jog-falls.jpg"
      },
      {
        "name": "Gopalaswamy Betta",
        "highlight": "Must-visit Chamarajanagar heritage, nature & sightseeing landmark.",
        "image": "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg"
      },
      {
        "name": "Male Mahadeshwara",
        "highlight": "Must-visit Chamarajanagar heritage, nature & sightseeing landmark.",
        "image": "/images/karnataka/jog-falls.jpg"
      }
    ]
  }
];
