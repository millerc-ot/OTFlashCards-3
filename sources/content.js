/**
 * OT Geography — Part 1 content
 * ----------------------------
 * This is the one file to edit when the lesson changes. Coordinates are WGS84
 * degrees as [longitude, latitude] (east and north are positive). Polygons are
 * rings of [lon, lat]; the app closes them. River `lines` run upstream to
 * downstream. The map is Web Mercator, 25°E–56°E, 39.6°N–24.92757°N (see
 * `projection` below and the formulas in geo.js).
 *
 * ADD A PLACE
 * 1. Copy an item in `items` and give it a new `id`.
 * 2. Set `unit` to "regions", "nations", "capitals", "waters", or a new unit id.
 * 3. Give it a `name`, an optional `biblical` name, and a `blurb`.
 * 4. Give it geometry: `polygons`, `lines`, and/or a `point` [lon, lat].
 * 5. Set `anchor` (where the dot or number sits) and `labelAt` (where the name sits).
 * 6. Set `quiz: true` to include it in that unit's quizzes.
 * 7. Set `inAll: false` only when the same place is already quizzed on another item
 *    (the Mediterranean is a region and a sea; only the sea is in the All quiz).
 * 8. Add the id to the `shapes`, `labels`, `pins`, or `emphasis` arrays of a lesson step.
 *
 * ADD A UNIT (later lessons: Israel's regions, tribal territories, the Mediterranean world)
 * 1. Add an object to `units`.
 * 2. Add items whose `unit` matches that id.
 * 3. Add lesson steps with the same `unit`. The app picks them up; no other file
 *    needs a change unless you want a new color or interaction.
 *
 * CAPITALS
 * A nation may set `capitalId` to a capital item's id. Egypt's is null on purpose
 * (this lesson does not quiz an Egyptian capital). To add one, create the city
 * item and set egypt.capitalId to its id. It will then be quizzed with the others
 * if that item has quiz: true — also add it to the capital lesson steps' `pins`.
 *
 * HIT TESTING
 * `radiusKm` is the Find-it tolerance for a point. `corridorKm` is the tolerance
 * for a river. `bufferKm` pads a small lake. `loseTo` lists item ids that win
 * when a tap lands inside them (the Jordan loses to Galilee and the Dead Sea).
 *
 * CONTENT DECISIONS (so a later edit doesn't "correct" them by accident)
 * - Babylon the city is at 32.54°N, 44.42°E, the ancient site, not the lesson
 *   deck's dot (which sat about 30 km northwest, on a modern reservoir).
 * - Deck typos are fixed: "shipwrecked"; the Egypt sentence ends with a period;
 *   the Persia sentence no longer has a double space or a broken "but where";
 *   the waters introduction matches the nations line ("where … are located").
 * - A comma was added in the mountains sentence ("Sea and Desert, prohibit").
 * - Nation outlines are the deck's heartlands. The nations introduction says so,
 *   and it keeps the deck's warning that these powers did not peak together.
 * - The Mediterranean is quizzed in Regions and again in Waters. The All quiz
 *   asks it once (the sea), so a student is not scored twice for one sea.
 * - Biblical names shown on reveal: Mediterranean = the Great Sea; Sea of Galilee
 *   = Sea of Chinnereth; Dead Sea = Salt Sea; Red Sea = Yam Suph (Sea of Reeds);
 *   Syria = Aram. Other biblical names were not added.
 * - Israel has a one-sentence bridge because the deck labeled it and gave it no
 *   callout. Egypt still has no capital.
 * - Nations are taught west to east: Egypt, Israel, Syria, Assyria, Babylon, Persia.
 * - Nineveh, Babylon, and Susa stay on the waters map as orientation dots. They
 *   are not waters-quiz items.
 * - Tigris and Euphrates are smooth curves along the rivers on the base map and
 *   share the Shatt al-Arab to the gulf. Seas are soft generalized shapes, not
 *   traced coastlines. The Red Sea includes the gulfs of Suez and Aqaba.
 */

export const course = {
  "id": "ot-geo-part-1",
  "title": "Old Testament Geography",
  "subtitle": "Spiritual insights from the Stage of the Bible",
  "part": "Part 1: The Fertile Crescent, Major nations, and Cities",
  "course": "Old Testament Literature",
  "school": "Cedarville University",
  "storageKey": "ot-geo-part1-v1"
};

export const projection = {
  "name": "Web Mercator",
  "lonMin": 25.0,
  "lonMax": 56.0,
  "latMax": 39.6,
  "latMin": 24.927570186739153,
  "note": "x = (lon - 25) / 31. y uses the Mercator formula in PROJECTION.md: (M(39.6°) - M(lat)) / (M(39.6°) - M(24.92757°))."
};

export const units = [
  {
    "id": "regions",
    "title": "Regions",
    "blurb": "Sea, desert, mountains, and the crescent they protect."
  },
  {
    "id": "nations",
    "title": "Nations",
    "blurb": "Six ancient powers. They never peaked together."
  },
  {
    "id": "capitals",
    "title": "Capitals",
    "blurb": "Five capital cities. Egypt has none in this quiz."
  },
  {
    "id": "waters",
    "title": "Waters",
    "blurb": "Seas and the four rivers, with biblical names."
  }
];

export const items = [
  {
    "id": "mediterranean-region",
    "unit": "regions",
    "kind": "region",
    "name": "Mediterranean Sea",
    "short": "Mediterranean",
    "biblical": "the Great Sea",
    "quiz": true,
    "inAll": false,
    "fill": "rgba(46, 116, 168, 0.45)",
    "stroke": "rgba(214, 232, 242, 0.95)",
    "polygons": [
      [
        [
          28.227,
          36.509
        ],
        [
          29.323,
          36.001
        ],
        [
          30.027,
          35.942
        ],
        [
          30.312,
          35.968
        ],
        [
          30.483,
          36.037
        ],
        [
          30.577,
          36.135
        ],
        [
          30.748,
          36.564
        ],
        [
          30.956,
          36.621
        ],
        [
          31.704,
          36.214
        ],
        [
          32.416,
          35.966
        ],
        [
          33.172,
          35.809
        ],
        [
          33.777,
          35.869
        ],
        [
          34.17,
          36.039
        ],
        [
          34.985,
          36.53
        ],
        [
          35.193,
          36.533
        ],
        [
          35.5,
          36.307
        ],
        [
          35.667,
          36.124
        ],
        [
          35.756,
          35.821
        ],
        [
          35.698,
          35.322
        ],
        [
          35.183,
          34.216
        ],
        [
          35.094,
          33.82
        ],
        [
          34.987,
          33.632
        ],
        [
          34.881,
          33.032
        ],
        [
          34.767,
          32.706
        ],
        [
          34.33,
          31.985
        ],
        [
          34.074,
          31.652
        ],
        [
          33.807,
          31.539
        ],
        [
          33.112,
          31.463
        ],
        [
          32.341,
          31.552
        ],
        [
          31.66,
          31.769
        ],
        [
          30.299,
          31.858
        ],
        [
          30.242,
          31.795
        ],
        [
          29.694,
          31.651
        ],
        [
          29.366,
          31.286
        ],
        [
          29.12,
          31.169
        ],
        [
          28.766,
          31.225
        ],
        [
          28.348,
          31.476
        ],
        [
          28.288,
          31.59
        ],
        [
          28.287,
          32.145
        ],
        [
          28.363,
          33.27
        ],
        [
          28.343,
          34.881
        ],
        [
          28.288,
          35.395
        ],
        [
          28.122,
          36.111
        ],
        [
          28.14,
          36.385
        ],
        [
          28.218,
          36.499
        ]
      ]
    ],
    "anchor": [
      31.7,
      34.15
    ],
    "labelAt": [
      31.15,
      34.35
    ],
    "blurb": "The Sea represents a huge barrier for travel in the ancient world. Even 2,000 years later, during the NT era, Paul was shipwrecked frequently!"
  },
  {
    "id": "arabian-desert",
    "unit": "regions",
    "kind": "region",
    "name": "Arabian Desert",
    "quiz": true,
    "fill": "rgba(176, 132, 78, 0.42)",
    "stroke": "rgba(243, 224, 190, 0.95)",
    "polygons": [
      [
        [
          39.24,
          34.463
        ],
        [
          38.352,
          34.306
        ],
        [
          37.935,
          34.128
        ],
        [
          37.434,
          33.675
        ],
        [
          37.11,
          33.14
        ],
        [
          37.057,
          32.956
        ],
        [
          36.969,
          31.663
        ],
        [
          37.057,
          30.549
        ],
        [
          37.041,
          30.36
        ],
        [
          36.954,
          30.157
        ],
        [
          37.0,
          30.098
        ],
        [
          36.934,
          29.995
        ],
        [
          36.878,
          29.732
        ],
        [
          36.867,
          29.05
        ],
        [
          37.26,
          28.775
        ],
        [
          38.454,
          28.227
        ],
        [
          40.337,
          28.08
        ],
        [
          41.002,
          27.93
        ],
        [
          41.88,
          27.846
        ],
        [
          42.558,
          27.879
        ],
        [
          43.405,
          28.033
        ],
        [
          43.725,
          28.137
        ],
        [
          44.154,
          28.448
        ],
        [
          44.292,
          28.623
        ],
        [
          44.468,
          29.062
        ],
        [
          44.502,
          29.791
        ],
        [
          44.379,
          30.348
        ],
        [
          44.002,
          30.864
        ],
        [
          43.68,
          31.139
        ],
        [
          43.667,
          31.228
        ],
        [
          43.419,
          31.492
        ],
        [
          42.799,
          32.458
        ],
        [
          41.977,
          33.249
        ],
        [
          41.509,
          33.607
        ],
        [
          40.886,
          33.979
        ],
        [
          40.012,
          34.342
        ],
        [
          39.262,
          34.462
        ]
      ]
    ],
    "anchor": [
      40.69,
      30.61
    ],
    "labelAt": [
      40.7,
      30.55
    ],
    "blurb": "The Arabian Desert, like the Sea, prohibited travel, forcing movement through the more hospitable corridor of the fertile crescent."
  },
  {
    "id": "mountains",
    "unit": "regions",
    "kind": "region",
    "name": "Mountains",
    "quiz": true,
    "fill": "rgba(122, 86, 52, 0.40)",
    "stroke": "rgba(232, 214, 190, 0.95)",
    "polygons": [
      [
        [
          36.212,
          37.025
        ],
        [
          36.247,
          37.456
        ],
        [
          36.527,
          37.791
        ],
        [
          37.331,
          38.433
        ],
        [
          37.647,
          38.599
        ],
        [
          37.925,
          38.679
        ],
        [
          39.493,
          38.737
        ],
        [
          40.758,
          38.921
        ],
        [
          41.383,
          38.947
        ],
        [
          44.393,
          38.9
        ],
        [
          48.37,
          38.737
        ],
        [
          48.702,
          38.55
        ],
        [
          48.793,
          38.445
        ],
        [
          49.157,
          37.611
        ],
        [
          49.351,
          37.308
        ],
        [
          50.195,
          36.636
        ],
        [
          50.366,
          36.365
        ],
        [
          50.535,
          35.929
        ],
        [
          50.827,
          35.384
        ],
        [
          51.014,
          34.609
        ],
        [
          51.042,
          34.236
        ],
        [
          50.986,
          33.781
        ],
        [
          50.729,
          33.145
        ],
        [
          50.682,
          32.253
        ],
        [
          50.623,
          32.105
        ],
        [
          50.351,
          32.023
        ],
        [
          50.113,
          32.03
        ],
        [
          49.7,
          32.162
        ],
        [
          49.013,
          32.489
        ],
        [
          48.111,
          33.041
        ],
        [
          47.326,
          33.35
        ],
        [
          47.039,
          33.52
        ],
        [
          46.805,
          33.74
        ],
        [
          46.461,
          34.234
        ],
        [
          46.298,
          34.631
        ],
        [
          45.924,
          35.896
        ],
        [
          45.667,
          36.338
        ],
        [
          45.112,
          36.745
        ],
        [
          43.017,
          37.691
        ],
        [
          42.381,
          37.88
        ],
        [
          41.384,
          38.032
        ],
        [
          39.917,
          38.128
        ],
        [
          38.435,
          38.08
        ],
        [
          38.117,
          38.01
        ],
        [
          37.134,
          37.643
        ],
        [
          36.302,
          37.108
        ]
      ]
    ],
    "anchor": [
      46.5,
      37.05
    ],
    "labelAt": [
      47.2,
      37.35
    ],
    "blurb": "The Mountains, like the Sea and Desert, prohibit any kind of robust travel or movement."
  },
  {
    "id": "fertile-crescent",
    "unit": "regions",
    "kind": "region",
    "name": "Fertile Crescent",
    "quiz": true,
    "fill": "rgba(96, 150, 88, 0.40)",
    "stroke": "rgba(214, 232, 200, 0.95)",
    "polygons": [
      [
        [
          35.229,
          31.015
        ],
        [
          34.926,
          31.079
        ],
        [
          34.697,
          31.207
        ],
        [
          34.594,
          31.412
        ],
        [
          34.614,
          31.574
        ],
        [
          34.764,
          32.034
        ],
        [
          35.441,
          33.32
        ],
        [
          35.637,
          33.831
        ],
        [
          35.9,
          34.317
        ],
        [
          35.998,
          34.758
        ],
        [
          36.05,
          35.766
        ],
        [
          36.522,
          36.546
        ],
        [
          36.786,
          36.881
        ],
        [
          37.053,
          37.117
        ],
        [
          38.056,
          37.637
        ],
        [
          38.408,
          37.77
        ],
        [
          39.009,
          37.833
        ],
        [
          40.179,
          37.822
        ],
        [
          41.353,
          37.66
        ],
        [
          42.14,
          37.394
        ],
        [
          43.369,
          36.833
        ],
        [
          43.788,
          36.461
        ],
        [
          44.154,
          36.012
        ],
        [
          44.803,
          35.44
        ],
        [
          44.923,
          35.277
        ],
        [
          45.245,
          34.511
        ],
        [
          45.426,
          34.197
        ],
        [
          45.935,
          33.607
        ],
        [
          46.272,
          33.321
        ],
        [
          47.099,
          32.957
        ],
        [
          48.049,
          32.378
        ],
        [
          48.377,
          32.122
        ],
        [
          48.506,
          31.959
        ],
        [
          49.474,
          31.297
        ],
        [
          49.702,
          31.097
        ],
        [
          50.012,
          30.713
        ],
        [
          50.138,
          30.488
        ],
        [
          50.092,
          30.373
        ],
        [
          49.942,
          30.32
        ],
        [
          49.492,
          30.34
        ],
        [
          49.262,
          30.411
        ],
        [
          48.914,
          30.398
        ],
        [
          48.267,
          30.171
        ],
        [
          48.143,
          29.984
        ],
        [
          48.116,
          29.616
        ],
        [
          47.914,
          29.317
        ],
        [
          46.988,
          29.354
        ],
        [
          46.479,
          29.542
        ],
        [
          46.194,
          29.748
        ],
        [
          45.644,
          30.477
        ],
        [
          45.343,
          30.787
        ],
        [
          45.111,
          31.135
        ],
        [
          44.474,
          31.673
        ],
        [
          43.576,
          32.756
        ],
        [
          42.936,
          33.341
        ],
        [
          42.395,
          33.95
        ],
        [
          41.973,
          34.261
        ],
        [
          41.507,
          34.519
        ],
        [
          40.083,
          34.784
        ],
        [
          39.086,
          34.79
        ],
        [
          38.072,
          34.697
        ],
        [
          37.394,
          34.549
        ],
        [
          37.089,
          34.376
        ],
        [
          36.877,
          34.191
        ],
        [
          36.771,
          33.968
        ],
        [
          36.553,
          33.221
        ],
        [
          36.41,
          32.422
        ],
        [
          35.977,
          31.545
        ],
        [
          35.828,
          30.949
        ],
        [
          35.773,
          30.912
        ],
        [
          35.228,
          31.014
        ]
      ]
    ],
    "anchor": [
      40.4,
      36.25
    ],
    "labelAt": [
      39.6,
      36.55
    ],
    "blurb": "The Fertile Crescent was the only pathway suitable for travel and living. It was watered on the west (Israel) by the prevailing moisture from the Mediterranean, and in the north and east by the Tigris and Euphrates rivers."
  },
  {
    "id": "egypt",
    "unit": "nations",
    "kind": "nation",
    "name": "Egypt",
    "quiz": true,
    "fill": "rgba(148, 48, 44, 0.42)",
    "stroke": "rgba(244, 210, 204, 0.95)",
    "polygons": [
      [
        [
          31.039,
          31.474
        ],
        [
          30.22,
          31.366
        ],
        [
          29.812,
          31.232
        ],
        [
          29.617,
          30.996
        ],
        [
          29.503,
          30.655
        ],
        [
          29.413,
          29.53
        ],
        [
          29.302,
          28.911
        ],
        [
          29.222,
          27.703
        ],
        [
          29.254,
          27.311
        ],
        [
          29.295,
          27.077
        ],
        [
          29.413,
          26.887
        ],
        [
          29.609,
          26.699
        ],
        [
          29.844,
          26.622
        ],
        [
          31.173,
          26.482
        ],
        [
          32.905,
          26.467
        ],
        [
          33.335,
          26.566
        ],
        [
          33.463,
          26.82
        ],
        [
          33.379,
          27.489
        ],
        [
          33.054,
          28.165
        ],
        [
          32.426,
          28.994
        ],
        [
          32.251,
          29.421
        ],
        [
          32.409,
          30.322
        ],
        [
          32.347,
          30.786
        ],
        [
          32.299,
          30.867
        ],
        [
          31.96,
          31.081
        ],
        [
          31.093,
          31.463
        ]
      ]
    ],
    "anchor": [
      31.15,
      28.85
    ],
    "labelAt": [
      31.15,
      28.7
    ],
    "blurb": "Egypt figures into Israel's history from the very beginning stories of Abraham in Genesis 12 down to her escape from slavery in the book of Exodus.",
    "capitalId": null,
    "z": 1
  },
  {
    "id": "israel",
    "unit": "nations",
    "kind": "nation",
    "name": "Israel",
    "quiz": true,
    "fill": "rgba(110, 176, 214, 0.5)",
    "stroke": "rgba(226, 242, 248, 0.98)",
    "polygons": [
      [
        [
          34.579,
          31.622
        ],
        [
          34.44,
          31.33
        ],
        [
          34.467,
          31.002
        ],
        [
          34.834,
          30.881
        ],
        [
          35.284,
          30.89
        ],
        [
          35.408,
          30.921
        ],
        [
          35.623,
          31.082
        ],
        [
          35.854,
          32.078
        ],
        [
          35.857,
          32.653
        ],
        [
          35.828,
          32.74
        ],
        [
          35.695,
          32.783
        ],
        [
          35.534,
          32.95
        ],
        [
          35.271,
          32.946
        ],
        [
          35.003,
          32.651
        ],
        [
          34.913,
          32.478
        ],
        [
          34.764,
          31.83
        ],
        [
          34.582,
          31.627
        ]
      ]
    ],
    "anchor": [
      35.05,
      31.55
    ],
    "labelAt": [
      34.85,
      31.35
    ],
    "blurb": "Israel is the land at the center of the Old Testament story, on the western end of the Fertile Crescent, between Egypt and the powers to the north and east.",
    "capitalId": "jerusalem",
    "z": 2
  },
  {
    "id": "syria",
    "unit": "nations",
    "kind": "nation",
    "name": "Syria",
    "quiz": true,
    "fill": "rgba(196, 146, 36, 0.5)",
    "stroke": "rgba(255, 236, 196, 0.98)",
    "polygons": [
      [
        [
          36.651,
          33.668
        ],
        [
          36.077,
          33.562
        ],
        [
          35.838,
          33.247
        ],
        [
          35.87,
          32.876
        ],
        [
          35.908,
          32.841
        ],
        [
          36.077,
          32.797
        ],
        [
          36.483,
          32.815
        ],
        [
          36.679,
          32.899
        ],
        [
          36.862,
          33.149
        ],
        [
          36.922,
          33.398
        ],
        [
          36.852,
          33.645
        ],
        [
          36.716,
          33.705
        ],
        [
          36.656,
          33.673
        ]
      ]
    ],
    "anchor": [
      36.45,
      33.35
    ],
    "labelAt": [
      36.15,
      33.85
    ],
    "blurb": "Syria plays a small role around the time of the exile of the northern 10 tribes, approximately 730 BC.",
    "capitalId": "damascus",
    "z": 4,
    "biblical": "Aram",
    "date": "730 BC"
  },
  {
    "id": "assyria",
    "unit": "nations",
    "kind": "nation",
    "name": "Assyria",
    "quiz": true,
    "fill": "rgba(96, 104, 114, 0.48)",
    "stroke": "rgba(230, 232, 234, 0.95)",
    "polygons": [
      [
        [
          43.315,
          36.481
        ],
        [
          42.001,
          36.769
        ],
        [
          40.159,
          36.773
        ],
        [
          39.68,
          36.735
        ],
        [
          39.186,
          36.596
        ],
        [
          38.398,
          36.181
        ],
        [
          38.341,
          36.036
        ],
        [
          38.395,
          35.716
        ],
        [
          38.599,
          35.3
        ],
        [
          39.102,
          34.854
        ],
        [
          39.521,
          34.686
        ],
        [
          39.919,
          34.595
        ],
        [
          40.867,
          34.502
        ],
        [
          41.272,
          34.405
        ],
        [
          41.9,
          34.335
        ],
        [
          42.534,
          34.308
        ],
        [
          43.682,
          34.348
        ],
        [
          43.945,
          34.481
        ],
        [
          44.08,
          34.634
        ],
        [
          44.285,
          35.045
        ],
        [
          44.32,
          35.563
        ],
        [
          44.281,
          35.851
        ],
        [
          44.137,
          36.029
        ],
        [
          43.327,
          36.48
        ]
      ]
    ],
    "anchor": [
      41.15,
      35.7
    ],
    "labelAt": [
      40.4,
      36.15
    ],
    "blurb": "God uses the Assyrians to exile the northern 10 tribes, aka Israel, in 722 BC. We will read about Assyrians in the books of Isaiah and Kings.",
    "capitalId": "nineveh",
    "z": 3,
    "date": "722 BC"
  },
  {
    "id": "babylon",
    "unit": "nations",
    "kind": "nation",
    "name": "Babylon",
    "quiz": true,
    "fill": "rgba(214, 122, 96, 0.46)",
    "stroke": "rgba(255, 226, 214, 0.95)",
    "polygons": [
      [
        [
          45.228,
          32.465
        ],
        [
          44.962,
          32.654
        ],
        [
          44.654,
          33.075
        ],
        [
          44.479,
          33.233
        ],
        [
          43.9,
          33.39
        ],
        [
          42.453,
          33.436
        ],
        [
          42.199,
          33.246
        ],
        [
          42.04,
          32.929
        ],
        [
          42.06,
          32.564
        ],
        [
          42.138,
          32.337
        ],
        [
          42.222,
          32.254
        ],
        [
          42.502,
          32.091
        ],
        [
          43.522,
          31.703
        ],
        [
          43.762,
          31.474
        ],
        [
          43.983,
          31.136
        ],
        [
          44.304,
          30.962
        ],
        [
          44.731,
          30.478
        ],
        [
          45.208,
          30.466
        ],
        [
          45.687,
          30.793
        ],
        [
          45.818,
          31.07
        ],
        [
          45.882,
          31.488
        ],
        [
          45.85,
          31.994
        ],
        [
          45.786,
          32.225
        ],
        [
          45.508,
          32.422
        ],
        [
          45.328,
          32.488
        ],
        [
          45.238,
          32.468
        ]
      ]
    ],
    "anchor": [
      43.55,
      31.7
    ],
    "labelAt": [
      43.15,
      31.55
    ],
    "blurb": "Babylon destroys Jerusalem and exiles the two southern tribes in 586 BC. We encounter Babylonians in the books of Kings, Jeremiah, Daniel, and Habakkuk.",
    "capitalId": "babylon-city",
    "z": 5,
    "date": "586 BC"
  },
  {
    "id": "persia",
    "unit": "nations",
    "kind": "nation",
    "name": "Persia",
    "quiz": true,
    "fill": "rgba(122, 82, 158, 0.46)",
    "stroke": "rgba(236, 220, 244, 0.95)",
    "polygons": [
      [
        [
          48.13,
          32.505
        ],
        [
          47.396,
          32.754
        ],
        [
          46.967,
          32.984
        ],
        [
          46.743,
          33.043
        ],
        [
          46.105,
          33.047
        ],
        [
          45.882,
          32.969
        ],
        [
          45.675,
          32.491
        ],
        [
          45.722,
          31.837
        ],
        [
          45.904,
          31.578
        ],
        [
          46.344,
          31.367
        ],
        [
          46.579,
          31.319
        ],
        [
          47.827,
          31.299
        ],
        [
          48.45,
          31.338
        ],
        [
          48.587,
          31.386
        ],
        [
          48.736,
          31.488
        ],
        [
          48.848,
          31.756
        ],
        [
          48.819,
          32.14
        ],
        [
          48.634,
          32.308
        ],
        [
          48.257,
          32.478
        ]
      ]
    ],
    "anchor": [
      47.25,
      32.35
    ],
    "labelAt": [
      47.35,
      32.7
    ],
    "blurb": "Persia plays only a small role in the OT, but it is where Esther lives after the exile is over.",
    "capitalId": "susa",
    "z": 6
  },
  {
    "id": "jerusalem",
    "unit": "capitals",
    "kind": "capital",
    "name": "Jerusalem",
    "quiz": true,
    "point": [
      35.21,
      31.77
    ],
    "anchor": [
      35.21,
      31.77
    ],
    "labelAt": [
      34.35,
      31.55
    ],
    "radiusKm": 30,
    "blurb": "Capital of Israel.",
    "nation": "Israel",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "damascus",
    "unit": "capitals",
    "kind": "capital",
    "name": "Damascus",
    "quiz": true,
    "point": [
      36.29,
      33.51
    ],
    "anchor": [
      36.29,
      33.51
    ],
    "labelAt": [
      35.35,
      33.95
    ],
    "radiusKm": 36,
    "blurb": "Capital of Syria (Aram).",
    "nation": "Syria",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "nineveh",
    "unit": "capitals",
    "kind": "capital",
    "name": "Nineveh",
    "quiz": true,
    "point": [
      43.15,
      36.36
    ],
    "anchor": [
      43.15,
      36.36
    ],
    "labelAt": [
      43.95,
      36.75
    ],
    "radiusKm": 40,
    "blurb": "Capital of Assyria.",
    "nation": "Assyria",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "babylon-city",
    "unit": "capitals",
    "kind": "capital",
    "name": "Babylon",
    "quiz": true,
    "point": [
      44.42,
      32.54
    ],
    "anchor": [
      44.42,
      32.54
    ],
    "labelAt": [
      45.15,
      32.95
    ],
    "radiusKm": 36,
    "blurb": "Capital of Babylon, at the ancient city. The Euphrates has shifted since antiquity, so the dot sits just beside today's channel.",
    "nation": "Babylon",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "susa",
    "unit": "capitals",
    "kind": "capital",
    "name": "Susa",
    "quiz": true,
    "point": [
      48.24,
      32.19
    ],
    "anchor": [
      48.24,
      32.19
    ],
    "labelAt": [
      49.05,
      32.55
    ],
    "radiusKm": 40,
    "blurb": "Capital of Persia.",
    "nation": "Persia",
    "fill": "#f4efe4",
    "stroke": "#1a140e"
  },
  {
    "id": "mediterranean-sea",
    "unit": "waters",
    "kind": "water",
    "name": "Mediterranean Sea",
    "short": "Mediterranean",
    "biblical": "the Great Sea",
    "quiz": true,
    "fill": "rgba(36, 104, 158, 0.38)",
    "stroke": "rgba(214, 232, 242, 0.9)",
    "polygons": [
                  [
                    [
                      25.9094,
                      39.5759
                    ],
                    [
                      26.3465,
                      39.5438
                    ],
                    [
                      26.6786,
                      39.4426
                    ],
                    [
                      26.9057,
                      39.2723
                    ],
                    [
                      27.0278,
                      39.0331
                    ],
                    [
                      27.0543,
                      38.7172
                    ],
                    [
                      26.996,
                      38.5315
                    ],
                    [
                      26.8671,
                      38.4053
                    ],
                    [
                      26.6675,
                      38.3386
                    ],
                    [
                      26.4965,
                      38.2772
                    ],
                    [
                      26.4938,
                      38.2209
                    ],
                    [
                      26.6101,
                      38.1582
                    ],
                    [
                      26.8343,
                      38.0866
                    ],
                    [
                      27.0316,
                      37.9759
                    ],
                    [
                      27.1931,
                      37.7719
                    ],
                    [
                      27.2542,
                      37.5563
                    ],
                    [
                      27.2778,
                      37.3157
                    ],
                    [
                      27.3563,
                      37.1368
                    ],
                    [
                      27.5424,
                      37.0102
                    ],
                    [
                      27.7617,
                      36.9865
                    ],
                    [
                      27.9754,
                      36.9949
                    ],
                    [
                      28.07,
                      36.9743
                    ],
                    [
                      28.0455,
                      36.9246
                    ],
                    [
                      27.8475,
                      36.8215
                    ],
                    [
                      27.7556,
                      36.7194
                    ],
                    [
                      27.8656,
                      36.609
                    ],
                    [
                      28.1775,
                      36.4903
                    ],
                    [
                      28.8348,
                      36.3356
                    ],
                    [
                      29.3695,
                      36.2724
                    ],
                    [
                      29.8416,
                      36.2855
                    ],
                    [
                      30.2512,
                      36.375
                    ],
                    [
                      30.6034,
                      36.5301
                    ],
                    [
                      31.0551,
                      36.6316
                    ],
                    [
                      31.4415,
                      36.6067
                    ],
                    [
                      31.85,
                      36.4877
                    ],
                    [
                      32.2948,
                      36.3116
                    ],
                    [
                      32.9811,
                      36.2222
                    ],
                    [
                      33.6393,
                      36.2677
                    ],
                    [
                      34.3943,
                      36.4171
                    ],
                    [
                      35.1304,
                      36.5573
                    ],
                    [
                      35.6545,
                      36.4997
                    ],
                    [
                      36.0116,
                      36.1494
                    ],
                    [
                      36.0587,
                      35.6466
                    ],
                    [
                      35.9722,
                      35.0424
                    ],
                    [
                      35.7988,
                      34.3947
                    ],
                    [
                      35.4601,
                      33.5238
                    ],
                    [
                      35.0819,
                      32.7896
                    ],
                    [
                      34.494,
                      32.1619
                    ],
                    [
                      33.6678,
                      31.6754
                    ],
                    [
                      32.6034,
                      31.33
                    ],
                    [
                      30.9989,
                      31.0875
                    ],
                    [
                      29.7641,
                      31.004
                    ],
                    [
                      28.6162,
                      31.012
                    ],
                    [
                      27.5551,
                      31.1115
                    ],
                    [
                      26.4061,
                      31.3909
                    ],
                    [
                      25.7429,
                      31.7922
                    ],
                    [
                      25.3139,
                      32.3547
                    ],
                    [
                      25.1191,
                      33.0784
                    ],
                    [
                      25.1062,
                      33.8337
                    ],
                    [
                      25.2236,
                      34.5181
                    ],
                    [
                      25.4242,
                      34.8579
                    ],
                    [
                      25.7197,
                      35.0132
                    ],
                    [
                      25.9473,
                      35.095
                    ],
                    [
                      25.999,
                      35.1879
                    ],
                    [
                      25.8542,
                      35.2548
                    ],
                    [
                      25.5593,
                      35.3307
                    ],
                    [
                      25.3007,
                      35.6055
                    ],
                    [
                      25.1248,
                      36.1263
                    ],
                    [
                      25.0213,
                      37.1236
                    ],
                    [
                      25.0385,
                      38.1029
                    ],
                    [
                      25.1725,
                      38.8515
                    ],
                    [
                      25.4256,
                      39.3375
                    ]
                  ]
                ],
    "anchor": [
      31.4,
      34.0
    ],
    "labelAt": [
      30.2,
      34.7
    ],
    "blurb": "The Great Sea. The same sea that hems in the west side of the Fertile Crescent."
  },
  {
    "id": "red-sea",
    "unit": "waters",
    "kind": "water",
    "name": "Red Sea",
    "biblical": "Yam Suph (Sea of Reeds)",
    "quiz": true,
    "fill": "rgba(32, 128, 168, 0.42)",
    "stroke": "rgba(210, 236, 242, 0.9)",
    "polygons": [
                  [
                    [
                      32.8126,
                      29.4868
                    ],
                    [
                      32.9277,
                      29.3176
                    ],
                    [
                      33.0246,
                      29.1632
                    ],
                    [
                      33.1033,
                      29.0235
                    ],
                    [
                      33.1638,
                      28.8984
                    ],
                    [
                      33.2062,
                      28.7881
                    ],
                    [
                      33.2355,
                      28.69
                    ],
                    [
                      33.287,
                      28.5863
                    ],
                    [
                      33.3657,
                      28.4744
                    ],
                    [
                      33.4717,
                      28.3545
                    ],
                    [
                      33.6049,
                      28.2264
                    ],
                    [
                      33.7654,
                      28.0902
                    ],
                    [
                      33.9206,
                      27.9746
                    ],
                    [
                      34.0542,
                      27.8942
                    ],
                    [
                      34.1663,
                      27.8488
                    ],
                    [
                      34.2567,
                      27.8386
                    ],
                    [
                      34.3256,
                      27.8634
                    ],
                    [
                      34.3801,
                      27.9238
                    ],
                    [
                      34.4347,
                      28.0211
                    ],
                    [
                      34.4892,
                      28.1552
                    ],
                    [
                      34.5437,
                      28.3261
                    ],
                    [
                      34.5982,
                      28.5338
                    ],
                    [
                      34.6524,
                      28.7699
                    ],
                    [
                      34.7047,
                      28.9755
                    ],
                    [
                      34.7546,
                      29.1422
                    ],
                    [
                      34.8023,
                      29.2699
                    ],
                    [
                      34.8477,
                      29.3588
                    ],
                    [
                      34.8909,
                      29.4087
                    ],
                    [
                      34.9181,
                      29.4078
                    ],
                    [
                      34.9227,
                      29.3503
                    ],
                    [
                      34.9045,
                      29.236
                    ],
                    [
                      34.8636,
                      29.0651
                    ],
                    [
                      34.8,
                      28.8375
                    ],
                    [
                      34.7338,
                      28.588
                    ],
                    [
                      34.705,
                      28.3862
                    ],
                    [
                      34.7137,
                      28.2323
                    ],
                    [
                      34.7599,
                      28.1261
                    ],
                    [
                      34.8436,
                      28.0676
                    ],
                    [
                      34.9661,
                      28.0399
                    ],
                    [
                      35.1372,
                      27.9234
                    ],
                    [
                      35.3582,
                      27.7013
                    ],
                    [
                      35.6292,
                      27.3734
                    ],
                    [
                      35.9502,
                      26.9399
                    ],
                    [
                      36.3212,
                      26.4006
                    ],
                    [
                      36.6058,
                      25.8978
                    ],
                    [
                      36.736,
                      25.5028
                    ],
                    [
                      36.7118,
                      25.2156
                    ],
                    [
                      36.5331,
                      25.036
                    ],
                    [
                      36.2001,
                      24.9642
                    ],
                    [
                      35.7795,
                      24.984
                    ],
                    [
                      35.4055,
                      25.063
                    ],
                    [
                      35.0781,
                      25.2014
                    ],
                    [
                      34.7973,
                      25.3991
                    ],
                    [
                      34.563,
                      25.656
                    ],
                    [
                      34.3742,
                      25.96
                    ],
                    [
                      34.2239,
                      26.2251
                    ],
                    [
                      34.1111,
                      26.439
                    ],
                    [
                      34.0358,
                      26.6017
                    ],
                    [
                      33.998,
                      26.7133
                    ],
                    [
                      33.9976,
                      26.7736
                    ],
                    [
                      33.9976,
                      26.8269
                    ],
                    [
                      33.9794,
                      26.8954
                    ],
                    [
                      33.9431,
                      26.979
                    ],
                    [
                      33.8886,
                      27.0777
                    ],
                    [
                      33.8159,
                      27.1915
                    ],
                    [
                      33.7368,
                      27.3113
                    ],
                    [
                      33.6747,
                      27.419
                    ],
                    [
                      33.6297,
                      27.5145
                    ],
                    [
                      33.6017,
                      27.5979
                    ],
                    [
                      33.5907,
                      27.669
                    ],
                    [
                      33.5911,
                      27.7324
                    ],
                    [
                      33.5631,
                      27.8183
                    ],
                    [
                      33.501,
                      27.9311
                    ],
                    [
                      33.4048,
                      28.0708
                    ],
                    [
                      33.2746,
                      28.2374
                    ],
                    [
                      33.1103,
                      28.4309
                    ],
                    [
                      32.9559,
                      28.6167
                    ],
                    [
                      32.8333,
                      28.7774
                    ],
                    [
                      32.7424,
                      28.913
                    ],
                    [
                      32.6834,
                      29.0236
                    ],
                    [
                      32.6561,
                      29.1091
                    ],
                    [
                      32.6474,
                      29.1766
                    ],
                    [
                      32.6308,
                      29.24
                    ],
                    [
                      32.6062,
                      29.2995
                    ],
                    [
                      32.5736,
                      29.355
                    ],
                    [
                      32.5331,
                      29.4064
                    ],
                    [
                      32.4871,
                      29.4548
                    ],
                    [
                      32.4522,
                      29.5062
                    ],
                    [
                      32.431,
                      29.5615
                    ],
                    [
                      32.4235,
                      29.6208
                    ],
                    [
                      32.4295,
                      29.6839
                    ],
                    [
                      32.4492,
                      29.751
                    ],
                    [
                      32.4855,
                      29.789
                    ],
                    [
                      32.54,
                      29.7817
                    ],
                    [
                      32.6127,
                      29.7288
                    ],
                    [
                      32.7036,
                      29.6305
                    ]
                  ]
                ],
    "anchor": [
      35.6,
      26.4
    ],
    "labelAt": [
      36.35,
      26.15
    ],
    "blurb": "Yam Suph, the Sea of Reeds. The gulfs of Suez and Aqaba are the two northern arms."
  },
  {
    "id": "persian-gulf",
    "unit": "waters",
    "kind": "water",
    "name": "Persian Gulf",
    "quiz": true,
    "fill": "rgba(28, 96, 168, 0.4)",
    "stroke": "rgba(210, 230, 244, 0.9)",
    "polygons": [
                  [
                    [
                      49.4633,
                      30.2774
                    ],
                    [
                      49.6828,
                      30.2169
                    ],
                    [
                      49.9069,
                      30.0848
                    ],
                    [
                      50.1355,
                      29.8813
                    ],
                    [
                      50.4474,
                      29.4985
                    ],
                    [
                      50.6866,
                      29.1279
                    ],
                    [
                      50.9414,
                      28.721
                    ],
                    [
                      51.2336,
                      28.3481
                    ],
                    [
                      51.6815,
                      27.9038
                    ],
                    [
                      52.0612,
                      27.6103
                    ],
                    [
                      52.4783,
                      27.3508
                    ],
                    [
                      52.9193,
                      27.1329
                    ],
                    [
                      53.5019,
                      26.9302
                    ],
                    [
                      53.9349,
                      26.8443
                    ],
                    [
                      54.3646,
                      26.8148
                    ],
                    [
                      54.7908,
                      26.842
                    ],
                    [
                      55.2856,
                      26.9109
                    ],
                    [
                      55.5335,
                      26.9318
                    ],
                    [
                      55.6759,
                      26.9264
                    ],
                    [
                      55.7126,
                      26.8947
                    ],
                    [
                      55.5973,
                      26.8113
                    ],
                    [
                      55.4928,
                      26.7464
                    ],
                    [
                      55.4406,
                      26.6978
                    ],
                    [
                      55.4406,
                      26.6654
                    ],
                    [
                      55.5218,
                      26.6474
                    ],
                    [
                      55.6437,
                      26.6528
                    ],
                    [
                      55.7648,
                      26.6412
                    ],
                    [
                      55.8587,
                      26.596
                    ],
                    [
                      55.9415,
                      26.4835
                    ],
                    [
                      55.9717,
                      26.3598
                    ],
                    [
                      55.9748,
                      26.2026
                    ],
                    [
                      55.8665,
                      26.045
                    ],
                    [
                      55.4837,
                      25.86
                    ],
                    [
                      55.0177,
                      25.7402
                    ],
                    [
                      54.3985,
                      25.6366
                    ],
                    [
                      53.6259,
                      25.5493
                    ],
                    [
                      52.6867,
                      25.4889
                    ],
                    [
                      52.1492,
                      25.4949
                    ],
                    [
                      51.7548,
                      25.545
                    ],
                    [
                      51.5035,
                      25.6391
                    ],
                    [
                      51.3735,
                      25.8217
                    ],
                    [
                      51.2993,
                      25.9172
                    ],
                    [
                      51.2115,
                      25.9554
                    ],
                    [
                      51.1101,
                      25.9363
                    ],
                    [
                      50.9536,
                      25.8217
                    ],
                    [
                      50.8232,
                      25.6837
                    ],
                    [
                      50.7013,
                      25.6066
                    ],
                    [
                      50.5907,
                      25.605
                    ],
                    [
                      50.461,
                      25.7205
                    ],
                    [
                      50.377,
                      25.8953
                    ],
                    [
                      50.2953,
                      26.1426
                    ],
                    [
                      50.1522,
                      26.4403
                    ],
                    [
                      49.8519,
                      26.9107
                    ],
                    [
                      49.5445,
                      27.3188
                    ],
                    [
                      49.1668,
                      27.7741
                    ],
                    [
                      48.7403,
                      28.2649
                    ],
                    [
                      48.3371,
                      28.8435
                    ],
                    [
                      48.1804,
                      29.209
                    ],
                    [
                      48.1486,
                      29.5157
                    ],
                    [
                      48.2417,
                      29.7635
                    ],
                    [
                      48.5185,
                      30.0081
                    ],
                    [
                      48.7365,
                      30.1408
                    ],
                    [
                      48.9545,
                      30.2311
                    ],
                    [
                      49.1726,
                      30.2792
                    ]
                  ]
                ],
    "anchor": [
      50.6,
      27.6
    ],
    "labelAt": [
      51.3,
      27.15
    ],
    "blurb": "The Persian Gulf, where the Tigris and Euphrates reach the sea."
  },
  {
    "id": "sea-of-galilee",
    "unit": "waters",
    "kind": "water",
    "name": "Sea of Galilee",
    "short": "Galilee",
    "biblical": "Sea of Chinnereth",
    "quiz": true,
    "fill": "rgba(186, 230, 120, 0.55)",
    "stroke": "rgba(255, 255, 255, 0.95)",
    "polygons": [
                  [
                    [
                      35.655,
                      32.802
                    ],
                    [
                      35.6538,
                      32.8211
                    ],
                    [
                      35.6502,
                      32.8396
                    ],
                    [
                      35.6443,
                      32.857
                    ],
                    [
                      35.6363,
                      32.8727
                    ],
                    [
                      35.6264,
                      32.8863
                    ],
                    [
                      35.615,
                      32.8973
                    ],
                    [
                      35.6024,
                      32.9054
                    ],
                    [
                      35.5889,
                      32.9103
                    ],
                    [
                      35.575,
                      32.912
                    ],
                    [
                      35.5611,
                      32.9103
                    ],
                    [
                      35.5476,
                      32.9054
                    ],
                    [
                      35.535,
                      32.8973
                    ],
                    [
                      35.5236,
                      32.8863
                    ],
                    [
                      35.5137,
                      32.8727
                    ],
                    [
                      35.5057,
                      32.857
                    ],
                    [
                      35.4998,
                      32.8396
                    ],
                    [
                      35.4962,
                      32.8211
                    ],
                    [
                      35.495,
                      32.802
                    ],
                    [
                      35.4962,
                      32.7829
                    ],
                    [
                      35.4998,
                      32.7644
                    ],
                    [
                      35.5057,
                      32.747
                    ],
                    [
                      35.5137,
                      32.7313
                    ],
                    [
                      35.5236,
                      32.7177
                    ],
                    [
                      35.535,
                      32.7067
                    ],
                    [
                      35.5476,
                      32.6986
                    ],
                    [
                      35.5611,
                      32.6937
                    ],
                    [
                      35.575,
                      32.692
                    ],
                    [
                      35.5889,
                      32.6937
                    ],
                    [
                      35.6024,
                      32.6986
                    ],
                    [
                      35.615,
                      32.7067
                    ],
                    [
                      35.6264,
                      32.7177
                    ],
                    [
                      35.6363,
                      32.7313
                    ],
                    [
                      35.6443,
                      32.747
                    ],
                    [
                      35.6502,
                      32.7644
                    ],
                    [
                      35.6538,
                      32.7829
                    ]
                  ]
                ],
    "bufferKm": 16,
    "anchor": [
      35.588,
      32.811
    ],
    "labelAt": [
      36.45,
      32.95
    ],
    "blurb": "The Sea of Chinnereth, a small lake on the Jordan. Zoom in — it is easy to miss."
  },
  {
    "id": "dead-sea",
    "unit": "waters",
    "kind": "water",
    "name": "Dead Sea",
    "biblical": "Salt Sea",
    "quiz": true,
    "fill": "rgba(232, 120, 72, 0.55)",
    "stroke": "rgba(255, 236, 220, 0.95)",
    "polygons": [
                  [
                    [
                      35.578,
                      31.535
                    ],
                    [
                      35.5768,
                      31.5725
                    ],
                    [
                      35.5731,
                      31.6092
                    ],
                    [
                      35.5671,
                      31.644
                    ],
                    [
                      35.5589,
                      31.6761
                    ],
                    [
                      35.5487,
                      31.7047
                    ],
                    [
                      35.5368,
                      31.7292
                    ],
                    [
                      35.5234,
                      31.7488
                    ],
                    [
                      35.5089,
                      31.7633
                    ],
                    [
                      35.4936,
                      31.772
                    ],
                    [
                      35.478,
                      31.775
                    ],
                    [
                      35.4624,
                      31.772
                    ],
                    [
                      35.4471,
                      31.7633
                    ],
                    [
                      35.4326,
                      31.7488
                    ],
                    [
                      35.4192,
                      31.7292
                    ],
                    [
                      35.4073,
                      31.7047
                    ],
                    [
                      35.3971,
                      31.6761
                    ],
                    [
                      35.3889,
                      31.644
                    ],
                    [
                      35.3829,
                      31.6092
                    ],
                    [
                      35.3792,
                      31.5725
                    ],
                    [
                      35.378,
                      31.535
                    ],
                    [
                      35.3792,
                      31.4975
                    ],
                    [
                      35.3829,
                      31.4608
                    ],
                    [
                      35.3889,
                      31.426
                    ],
                    [
                      35.3971,
                      31.3939
                    ],
                    [
                      35.4073,
                      31.3653
                    ],
                    [
                      35.4192,
                      31.3408
                    ],
                    [
                      35.4326,
                      31.3212
                    ],
                    [
                      35.4471,
                      31.3067
                    ],
                    [
                      35.4624,
                      31.298
                    ],
                    [
                      35.478,
                      31.295
                    ],
                    [
                      35.4936,
                      31.298
                    ],
                    [
                      35.5089,
                      31.3067
                    ],
                    [
                      35.5234,
                      31.3212
                    ],
                    [
                      35.5368,
                      31.3408
                    ],
                    [
                      35.5487,
                      31.3653
                    ],
                    [
                      35.5589,
                      31.3939
                    ],
                    [
                      35.5671,
                      31.426
                    ],
                    [
                      35.5731,
                      31.4608
                    ],
                    [
                      35.5768,
                      31.4975
                    ]
                  ]
                ],
    "bufferKm": 14,
    "anchor": [
      35.49,
      31.53
    ],
    "labelAt": [
      36.35,
      31.35
    ],
    "blurb": "The Salt Sea. The Jordan River ends here."
  },
  {
    "id": "jordan",
    "unit": "waters",
    "kind": "river",
    "name": "Jordan River",
    "short": "Jordan",
    "quiz": true,
    "stroke": "#7ee0c8",
    "halo": "rgba(8, 28, 32, 0.85)",
    "lines": [
               [
                 [
                   35.588,
                   32.72
                 ],
                 [
                   35.5866,
                   32.7048
                 ],
                 [
                   35.5839,
                   32.6745
                 ],
                 [
                   35.5798,
                   32.6291
                 ],
                 [
                   35.5742,
                   32.5684
                 ],
                 [
                   35.5674,
                   32.4927
                 ],
                 [
                   35.5591,
                   32.4017
                 ],
                 [
                   35.5495,
                   32.2956
                 ],
                 [
                   35.5385,
                   32.1744
                 ],
                 [
                   35.5289,
                   32.0683
                 ],
                 [
                   35.5206,
                   31.9773
                 ],
                 [
                   35.5138,
                   31.9016
                 ],
                 [
                   35.5082,
                   31.8409
                 ],
                 [
                   35.5041,
                   31.7955
                 ],
                 [
                   35.5014,
                   31.7652
                 ],
                 [
                   35.5,
                   31.75
                 ]
               ]
             ],
    "corridorKm": 14,
    "loseTo": [
      "sea-of-galilee",
      "dead-sea"
    ],
    "anchor": [
      35.55,
      32.2
    ],
    "labelAt": [
      36.25,
      32.15
    ],
    "blurb": "The Jordan runs from the Sea of Galilee south to the Dead Sea."
  },
  {
    "id": "nile",
    "unit": "waters",
    "kind": "river",
    "name": "Nile River",
    "short": "Nile",
    "quiz": true,
    "stroke": "#5ddea0",
    "halo": "rgba(8, 28, 24, 0.85)",
    "lines": [
               [
                 [
                   32.7581,
                   25.1397
                 ],
                 [
                   32.7541,
                   25.1456
                 ],
                 [
                   32.7339,
                   25.1753
                 ],
                 [
                   32.6975,
                   25.2286
                 ],
                 [
                   32.645,
                   25.3057
                 ],
                 [
                   32.6128,
                   25.3531
                 ],
                 [
                   32.5709,
                   25.4588
                 ],
                 [
                   32.5593,
                   25.5789
                 ],
                 [
                   32.5779,
                   25.7135
                 ],
                 [
                   32.6269,
                   25.8625
                 ],
                 [
                   32.643,
                   25.9294
                 ],
                 [
                   32.639,
                   26.0355
                 ],
                 [
                   32.5865,
                   26.1043
                 ],
                 [
                   32.4856,
                   26.1358
                 ],
                 [
                   32.417,
                   26.1377
                 ],
                 [
                   32.2449,
                   26.2007
                 ],
                 [
                   32.0265,
                   26.3431
                 ],
                 [
                   31.7616,
                   26.5647
                 ],
                 [
                   31.4503,
                   26.8656
                 ],
                 [
                   31.3067,
                   27.0193
                 ],
                 [
                   31.0734,
                   27.3067
                 ],
                 [
                   30.9117,
                   27.5674
                 ],
                 [
                   30.8216,
                   27.8015
                 ],
                 [
                   30.8034,
                   27.9086
                 ],
                 [
                   30.7958,
                   28.1283
                 ],
                 [
                   30.8266,
                   28.3556
                 ],
                 [
                   30.8957,
                   28.5903
                 ],
                 [
                   31.0032,
                   28.8326
                 ],
                 [
                   31.0549,
                   28.9519
                 ],
                 [
                   31.138,
                   29.1822
                 ],
                 [
                   31.1937,
                   29.4015
                 ],
                 [
                   31.2222,
                   29.6097
                 ],
                 [
                   31.2263,
                   29.7096
                 ],
                 [
                   31.2328,
                   29.8721
                 ],
                 [
                   31.2374,
                   29.9845
                 ],
                 [
                   31.2399,
                   30.047
                 ]
               ],
               [
                 [
                   31.2404,
                   30.0595
                 ],
                 [
                   31.2346,
                   30.0645
                 ],
                 [
                   31.223,
                   30.0745
                 ],
                 [
                   31.2056,
                   30.0896
                 ],
                 [
                   31.1824,
                   30.1096
                 ],
                 [
                   31.1534,
                   30.1347
                 ],
                 [
                   31.1185,
                   30.1648
                 ],
                 [
                   31.0779,
                   30.1999
                 ],
                 [
                   31.0315,
                   30.24
                 ],
                 [
                   30.9891,
                   30.2842
                 ],
                 [
                   30.9507,
                   30.3325
                 ],
                 [
                   30.9164,
                   30.3849
                 ],
                 [
                   30.8862,
                   30.4414
                 ],
                 [
                   30.8599,
                   30.502
                 ],
                 [
                   30.8377,
                   30.5667
                 ],
                 [
                   30.8196,
                   30.6356
                 ],
                 [
                   30.8054,
                   30.7084
                 ],
                 [
                   30.7875,
                   30.7798
                 ],
                 [
                   30.7658,
                   30.8496
                 ],
                 [
                   30.7404,
                   30.9178
                 ],
                 [
                   30.7111,
                   30.9845
                 ],
                 [
                   30.678,
                   31.0496
                 ],
                 [
                   30.6412,
                   31.1131
                 ],
                 [
                   30.6006,
                   31.1751
                 ],
                 [
                   30.5562,
                   31.2355
                 ],
                 [
                   30.5174,
                   31.2884
                 ],
                 [
                   30.4841,
                   31.3337
                 ],
                 [
                   30.4563,
                   31.3715
                 ],
                 [
                   30.4341,
                   31.4017
                 ],
                 [
                   30.4174,
                   31.4243
                 ],
                 [
                   30.4063,
                   31.4394
                 ],
                 [
                   30.4008,
                   31.447
                 ]
               ],
               [
                 [
                   31.2404,
                   30.0595
                 ],
                 [
                   31.2384,
                   30.0636
                 ],
                 [
                   31.2343,
                   30.0719
                 ],
                 [
                   31.2283,
                   30.0844
                 ],
                 [
                   31.2202,
                   30.1009
                 ],
                 [
                   31.2101,
                   30.1216
                 ],
                 [
                   31.198,
                   30.1465
                 ],
                 [
                   31.1839,
                   30.1755
                 ],
                 [
                   31.1677,
                   30.2086
                 ],
                 [
                   31.1559,
                   30.2469
                 ],
                 [
                   31.1483,
                   30.2905
                 ],
                 [
                   31.145,
                   30.3392
                 ],
                 [
                   31.146,
                   30.3931
                 ],
                 [
                   31.1513,
                   30.4522
                 ],
                 [
                   31.1609,
                   30.5165
                 ],
                 [
                   31.1748,
                   30.586
                 ],
                 [
                   31.1929,
                   30.6607
                 ],
                 [
                   31.2197,
                   30.7358
                 ],
                 [
                   31.255,
                   30.8112
                 ],
                 [
                   31.2989,
                   30.887
                 ],
                 [
                   31.3514,
                   30.9631
                 ],
                 [
                   31.4124,
                   31.0397
                 ],
                 [
                   31.482,
                   31.1166
                 ],
                 [
                   31.5603,
                   31.1939
                 ],
                 [
                   31.647,
                   31.2715
                 ],
                 [
                   31.723,
                   31.3395
                 ],
                 [
                   31.7881,
                   31.3977
                 ],
                 [
                   31.8423,
                   31.4462
                 ],
                 [
                   31.8857,
                   31.4851
                 ],
                 [
                   31.9183,
                   31.5142
                 ],
                 [
                   31.94,
                   31.5336
                 ],
                 [
                   31.9508,
                   31.5433
                 ]
               ]
             ],
    "corridorKm": 28,
    "anchor": [
      31.15,
      28.2
    ],
    "labelAt": [
      29.55,
      27.9
    ],
    "blurb": "The Nile, the river of Egypt, from the valley up through the delta."
  },
  {
    "id": "euphrates",
    "unit": "waters",
    "kind": "river",
    "name": "Euphrates River",
    "short": "Euphrates",
    "quiz": true,
    "prominent": true,
    "stroke": "#ff5a4a",
    "halo": "rgba(40, 8, 6, 0.75)",
    "lines": [
               [
                 [
                   38.506,
                   38.7552
                 ],
                 [
                   38.5022,
                   38.7397
                 ],
                 [
                   38.4921,
                   38.6983
                 ],
                 [
                   38.4717,
                   38.6145
                 ],
                 [
                   38.5016,
                   38.5257
                 ],
                 [
                   38.6152,
                   38.4269
                 ],
                 [
                   38.8617,
                   38.2951
                 ],
                 [
                   39.039,
                   38.1735
                 ],
                 [
                   39.0995,
                   38.0404
                 ],
                 [
                   39.0181,
                   37.8656
                 ],
                 [
                   38.8598,
                   37.7224
                 ],
                 [
                   38.6479,
                   37.5926
                 ],
                 [
                   38.3228,
                   37.4548
                 ],
                 [
                   38.1018,
                   37.3246
                 ],
                 [
                   38.0084,
                   37.1576
                 ],
                 [
                   38.065,
                   36.9086
                 ],
                 [
                   38.1476,
                   36.6954
                 ],
                 [
                   38.1829,
                   36.5032
                 ],
                 [
                   38.1629,
                   36.3003
                 ],
                 [
                   38.2237,
                   36.1531
                 ],
                 [
                   38.4533,
                   36.0248
                 ],
                 [
                   38.9515,
                   35.8957
                 ],
                 [
                   39.4321,
                   35.7402
                 ],
                 [
                   39.8812,
                   35.4889
                 ],
                 [
                   40.3784,
                   35.0609
                 ],
                 [
                   40.7581,
                   34.7322
                 ],
                 [
                   41.1062,
                   34.5299
                 ],
                 [
                   41.4824,
                   34.4541
                 ],
                 [
                   41.7829,
                   34.4016
                 ],
                 [
                   42.0881,
                   34.2614
                 ],
                 [
                   42.4607,
                   33.9777
                 ],
                 [
                   42.7792,
                   33.7248
                 ],
                 [
                   43.1071,
                   33.5172
                 ],
                 [
                   43.5132,
                   33.3281
                 ],
                 [
                   43.8327,
                   33.1242
                 ],
                 [
                   44.1127,
                   32.8052
                 ],
                 [
                   44.3967,
                   32.2705
                 ],
                 [
                   44.6761,
                   31.8261
                 ],
                 [
                   45.0595,
                   31.4796
                 ],
                 [
                   45.657,
                   31.193
                 ],
                 [
                   46.1578,
                   31.0428
                 ],
                 [
                   46.5766,
                   30.9587
                 ],
                 [
                   46.9709,
                   30.945
                 ],
                 [
                   47.267,
                   30.9072
                 ],
                 [
                   47.5773,
                   30.7702
                 ],
                 [
                   47.9685,
                   30.4749
                 ],
                 [
                   48.239,
                   30.2347
                 ],
                 [
                   48.4056,
                   30.0869
                 ]
               ]
             ],
    "corridorKm": 26,
    "anchor": [
      40.6,
      35.15
    ],
    "labelAt": [
      40.15,
      35.85
    ],
    "blurb": "The Euphrates is the western of the two great rivers. With the Tigris, it watered the Fertile Crescent. Babylon sat on its ancient course."
  },
  {
    "id": "tigris",
    "unit": "waters",
    "kind": "river",
    "name": "Tigris River",
    "short": "Tigris",
    "quiz": true,
    "prominent": true,
    "stroke": "#ffe14a",
    "halo": "rgba(40, 28, 4, 0.75)",
    "lines": [
               [
                 [
                   42.7523,
                   39.5191
                 ],
                 [
                   42.7391,
                   39.4979
                 ],
                 [
                   42.7037,
                   39.4413
                 ],
                 [
                   42.6322,
                   39.3267
                 ],
                 [
                   42.4935,
                   39.212
                 ],
                 [
                   42.2412,
                   39.0946
                 ],
                 [
                   41.7887,
                   38.9502
                 ],
                 [
                   41.3841,
                   38.7995
                 ],
                 [
                   41.0284,
                   38.6001
                 ],
                 [
                   40.666,
                   38.2967
                 ],
                 [
                   40.5285,
                   38.0619
                 ],
                 [
                   40.6243,
                   37.8974
                 ],
                 [
                   41.0474,
                   37.793
                 ],
                 [
                   41.4609,
                   37.7231
                 ],
                 [
                   41.7813,
                   37.6232
                 ],
                 [
                   42.043,
                   37.4634
                 ],
                 [
                   42.2419,
                   37.2778
                 ],
                 [
                   42.4866,
                   37.0298
                 ],
                 [
                   42.8406,
                   36.6497
                 ],
                 [
                   43.097,
                   36.3263
                 ],
                 [
                   43.2509,
                   36.0438
                 ],
                 [
                   43.3003,
                   35.7589
                 ],
                 [
                   43.3281,
                   35.5065
                 ],
                 [
                   43.4189,
                   35.195
                 ],
                 [
                   43.6111,
                   34.7431
                 ],
                 [
                   43.7972,
                   34.4014
                 ],
                 [
                   43.9738,
                   34.167
                 ],
                 [
                   44.1732,
                   34.0274
                 ],
                 [
                   44.2987,
                   33.9505
                 ],
                 [
                   44.3643,
                   33.8498
                 ],
                 [
                   44.3639,
                   33.6979
                 ],
                 [
                   44.3545,
                   33.564
                 ],
                 [
                   44.3797,
                   33.4378
                 ],
                 [
                   44.4557,
                   33.2966
                 ],
                 [
                   44.5809,
                   33.1683
                 ],
                 [
                   44.7802,
                   33.016
                 ],
                 [
                   45.1172,
                   32.8014
                 ],
                 [
                   45.437,
                   32.644
                 ],
                 [
                   45.7599,
                   32.5422
                 ],
                 [
                   46.1515,
                   32.4935
                 ],
                 [
                   46.4719,
                   32.3873
                 ],
                 [
                   46.7797,
                   32.1253
                 ],
                 [
                   47.1324,
                   31.6055
                 ],
                 [
                   47.4191,
                   31.1429
                 ],
                 [
                   47.7041,
                   30.7613
                 ],
                 [
                   48.0442,
                   30.41
                 ],
                 [
                   48.2737,
                   30.205
                 ],
                 [
                   48.415,
                   30.0788
                 ]
               ]
             ],
    "corridorKm": 26,
    "anchor": [
      44.0,
      34.85
    ],
    "labelAt": [
      45.15,
      34.55
    ],
    "blurb": "The Tigris is the eastern river. It passes Nineveh and, with the Euphrates, reaches the Persian Gulf."
  }
];

export const lesson = [
  {
    "id": "regions-roadmap",
    "unit": "regions",
    "title": "The major regions",
    "body": "First, we'll look at the **major regions** of the Ancient Middle East and then progress to the geographical features and the nations and boundaries.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [],
    "emphasis": [],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "regions-med",
    "unit": "regions",
    "title": "Mediterranean Sea",
    "body": "The Sea represents a huge barrier for travel in the ancient world. Even 2,000 years later, during the NT era, Paul was shipwrecked frequently!",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [
      "mediterranean-region"
    ],
    "emphasis": [
      "mediterranean-region"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "the Great Sea"
  },
  {
    "id": "regions-desert",
    "unit": "regions",
    "title": "Arabian Desert",
    "body": "The Arabian Desert, like the Sea, prohibited travel, forcing movement through the more hospitable corridor of the fertile crescent.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [
      "mediterranean-region",
      "arabian-desert"
    ],
    "emphasis": [
      "arabian-desert"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "regions-mountains",
    "unit": "regions",
    "title": "Mountains",
    "body": "The Mountains, like the Sea and Desert, prohibit any kind of robust travel or movement.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [
      "mediterranean-region",
      "arabian-desert",
      "mountains"
    ],
    "emphasis": [
      "mountains"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "regions-crescent",
    "unit": "regions",
    "title": "Fertile Crescent",
    "body": "The Fertile Crescent was the only pathway suitable for travel and living. It was watered on the west (Israel) by the prevailing moisture from the Mediterranean, and in the north and east by the Tigris and Euphrates rivers.\n\nThe sea, the desert, and the mountains funnel travel through that crescent. It was the corridor for trade, armies, and the patriarchs.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "labels": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "emphasis": [
      "fertile-crescent"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": true
  },
  {
    "id": "nations-roadmap",
    "unit": "nations",
    "title": "Nations come and go",
    "body": "Second, we'll look at where the **major nations** of the OT are located. Remember that since we're covering 1,500 years of history from Genesis to Malachi, nations come and go. So the Assyrians, Egyptians, and Babylonians are not all formidable, world-dominating powers at the same time, but this map shows the areas they covered in their prime.\n\nThese outlines are the heartlands used in this lesson, not the fullest reach of each empire.",
    "shapes": [],
    "labels": [],
    "emphasis": [],
    "ghosts": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent"
    ],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-egypt",
    "unit": "nations",
    "title": "Egypt",
    "body": "Egypt figures into Israel's history from the very beginning stories of Abraham in Genesis 12 down to her escape from slavery in the book of Exodus.",
    "shapes": [
      "egypt"
    ],
    "labels": [
      "egypt"
    ],
    "emphasis": [
      "egypt"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-israel",
    "unit": "nations",
    "title": "Israel",
    "body": "Israel is the land at the center of the Old Testament story, on the western end of the Fertile Crescent, between Egypt and the powers to the north and east.",
    "shapes": [
      "egypt",
      "israel"
    ],
    "labels": [
      "egypt",
      "israel"
    ],
    "emphasis": [
      "israel"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-syria",
    "unit": "nations",
    "title": "Syria",
    "body": "Syria plays a small role around the time of the exile of the northern 10 tribes, approximately 730 BC.",
    "shapes": [
      "egypt",
      "israel",
      "syria"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria"
    ],
    "emphasis": [
      "syria"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "Aram"
  },
  {
    "id": "nations-assyria",
    "unit": "nations",
    "title": "Assyria",
    "body": "God uses the Assyrians to exile the northern 10 tribes, aka Israel, in 722 BC. We will read about Assyrians in the books of Isaiah and Kings.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria"
    ],
    "emphasis": [
      "assyria"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-babylon",
    "unit": "nations",
    "title": "Babylon",
    "body": "Babylon destroys Jerusalem and exiles the two southern tribes in 586 BC. We encounter Babylonians in the books of Kings, Jeremiah, Daniel, and Habakkuk.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon"
    ],
    "emphasis": [
      "babylon"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "nations-persia",
    "unit": "nations",
    "title": "Persia",
    "body": "Persia plays only a small role in the OT, but it is where Esther lives after the exile is over.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "persia"
    ],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": true
  },
  {
    "id": "capitals-intro",
    "unit": "capitals",
    "title": "Capital cities",
    "body": "On this map, I've simply added important names of capital cities. Egypt is on the map, but this lesson does not quiz an Egyptian capital.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "cap-jerusalem",
    "unit": "capitals",
    "title": "Jerusalem",
    "body": "Jerusalem, capital of Israel.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "jerusalem"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem"
    ],
    "quizPrompt": false
  },
  {
    "id": "cap-damascus",
    "unit": "capitals",
    "title": "Damascus",
    "body": "Damascus, capital of Syria (Aram).",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "damascus"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem",
      "damascus"
    ],
    "quizPrompt": false,
    "biblical": "Aram"
  },
  {
    "id": "cap-nineveh",
    "unit": "capitals",
    "title": "Nineveh",
    "body": "Nineveh, capital of Assyria.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "nineveh"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem",
      "damascus",
      "nineveh"
    ],
    "quizPrompt": false
  },
  {
    "id": "cap-babylon",
    "unit": "capitals",
    "title": "Babylon",
    "body": "Babylon, capital of Babylon. The dot is the ancient city (32.54°N, 44.42°E). The Euphrates has shifted since antiquity, so it sits just beside today's channel.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "babylon-city"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city"
    ],
    "quizPrompt": false
  },
  {
    "id": "cap-susa",
    "unit": "capitals",
    "title": "Susa",
    "body": "Susa, capital of Persia.",
    "shapes": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "labels": [
      "egypt",
      "israel",
      "syria",
      "assyria",
      "babylon",
      "persia"
    ],
    "emphasis": [
      "susa"
    ],
    "ghosts": [],
    "pins": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "jerusalem",
      "damascus",
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "quizPrompt": true
  },
  {
    "id": "waters-intro",
    "unit": "waters",
    "title": "Waters and rivers",
    "body": "Finally, we'll look at where the **major bodies of water and rivers** of the OT are located.",
    "shapes": [],
    "labels": [],
    "emphasis": [],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "quizPrompt": false
  },
  {
    "id": "w-med",
    "unit": "waters",
    "title": "Mediterranean Sea",
    "body": "The Great Sea of the biblical writers — the same barrier you met in the regions lesson.",
    "shapes": [
      "mediterranean-sea"
    ],
    "labels": [
      "mediterranean-sea"
    ],
    "emphasis": [
      "mediterranean-sea"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "the Great Sea"
  },
  {
    "id": "w-nile",
    "unit": "waters",
    "title": "Nile River",
    "body": "The Nile, the river of Egypt.",
    "shapes": [
      "mediterranean-sea",
      "nile"
    ],
    "labels": [
      "mediterranean-sea",
      "nile"
    ],
    "emphasis": [
      "nile"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "w-red",
    "unit": "waters",
    "title": "Red Sea",
    "body": "Yam Suph, the Sea of Reeds, with the gulfs of Suez and Aqaba at its north end.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea"
    ],
    "emphasis": [
      "red-sea"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "Yam Suph (Sea of Reeds)"
  },
  {
    "id": "w-galilee",
    "unit": "waters",
    "title": "Sea of Galilee",
    "body": "The Sea of Chinnereth. It is small — use the zoom controls if you need a closer look.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee"
    ],
    "emphasis": [
      "sea-of-galilee"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "Sea of Chinnereth"
  },
  {
    "id": "w-jordan",
    "unit": "waters",
    "title": "Jordan River",
    "body": "The Jordan River runs from the Sea of Galilee to the Dead Sea.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan"
    ],
    "emphasis": [
      "jordan"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false
  },
  {
    "id": "w-dead",
    "unit": "waters",
    "title": "Dead Sea",
    "body": "The Salt Sea. The Jordan ends here.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea"
    ],
    "emphasis": [
      "dead-sea"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": false,
    "biblical": "Salt Sea"
  },
  {
    "id": "w-euphrates",
    "unit": "waters",
    "title": "Euphrates River",
    "body": "The Euphrates is the western of the two great rivers that water the Fertile Crescent. Babylon's ancient site is on its old course.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates"
    ],
    "emphasis": [
      "euphrates"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "quizPrompt": false
  },
  {
    "id": "w-tigris",
    "unit": "waters",
    "title": "Tigris River",
    "body": "The Tigris is the eastern river. It flows past Nineveh, then south to meet the Euphrates on the way to the gulf. These two rivers are the highways of Assyria and Babylon.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates",
      "tigris"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates",
      "tigris"
    ],
    "emphasis": [
      "tigris"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "quizPrompt": false
  },
  {
    "id": "w-gulf",
    "unit": "waters",
    "title": "Persian Gulf",
    "body": "The Persian Gulf receives the Tigris and the Euphrates.",
    "shapes": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates",
      "tigris",
      "persian-gulf"
    ],
    "labels": [
      "mediterranean-sea",
      "nile",
      "red-sea",
      "sea-of-galilee",
      "jordan",
      "dead-sea",
      "euphrates",
      "tigris",
      "persian-gulf"
    ],
    "emphasis": [
      "persian-gulf"
    ],
    "ghosts": [],
    "pins": [
      "nineveh",
      "babylon-city",
      "susa"
    ],
    "pinLabels": [],
    "quizPrompt": true
  },
  {
    "id": "end",
    "unit": "end",
    "title": "Nice work! You finished …",
    "body": "Part 1: The Fertile Crescent, Major nations, and Cities.\n\nYou can now name the four regions and say why the sea, the desert, and the mountains funnel travel through the crescent. You can place Egypt, Israel, Syria (Aram), Assyria, Babylon, and Persia — and you know they did not all peak at once (730, 722, and 586 BC). You can find Jerusalem, Damascus, Nineveh, Babylon, and Susa. And you can trace the seas and the four rivers, including the biblical names: the Great Sea, the Sea of Chinnereth, the Salt Sea, and Yam Suph.",
    "shapes": [
      "mediterranean-region",
      "arabian-desert",
      "mountains",
      "fertile-crescent",
      "euphrates",
      "tigris",
      "nile",
      "jordan",
      "sea-of-galilee",
      "dead-sea"
    ],
    "labels": [
      "fertile-crescent",
      "euphrates",
      "tigris"
    ],
    "emphasis": [],
    "ghosts": [],
    "pins": [],
    "pinLabels": [],
    "quizPrompt": false,
    "end": true
  }
];

export const credits = [
  "Base map: NASA Blue Marble, SRTM / AWS Terrain, HydroSHEDS, Natural Earth.",
  "Modern borders on the Then & Now overlay: Natural Earth.",
  "Region and nation outlines follow the teaching shapes from the Old Testament Literature lesson, converted to latitude and longitude.",
  "Prepared for Old Testament Literature, Cedarville University."
];
