const PRODUCTION_MODE = true;
const appdb = {
  config: {
    subject: "",
    class: "Class 6",
    id: "riz_569",
    totalPages: 216,
    bookWidth: 1259,
    bookHeight: 1646,
    prePages: [
      { pageUrl: "cover.jpg", pageName: "Cover" },
      { pageUrl: "blank.jpg", pageName: "Blank" },
    ],
  },

  ebook: {
    toc: {
      icon: "fa-book",
      menu: "Table of Contents",
      link: "content",
      data: [
        {
          page: 7,
          title: "1. The Wonderful World of Science",
        },
        {
          page: 17,
          title: "2. Diversity in the Living World",
        },
        {
          page: 41,
          title: "3. Mindful Eating: A Path to a Healthy Body",
        },
        {
          page: 62,
          title: "4. Exploring Magnets",
        },
        {
          page: 78,
          title: "5. Measurement of Length and Motion",
        },
        {
          page: 94,
          title: "6. Materials Around Us",
        },
        {
          page: 113,
          title: "7. Temperature and Its Measurement",
        },
        {
          page: 127,
          title: "8. A Journey through States of Water",
        },
        {
          page: 140,
          title: "9. Methods of Separation in Everyday Life",
        },
        {
          page: 156,
          title: "10. Living Creatures: Exploring their Characteristics",
        },
        {
          page: 179,
          title: "11. Nature's Treasures",
        },
        {
          page: 197,
          title: "12. Beyond Earth",
        },

      ],
    },
    Animations: {
      icon: "fa-video-camera",
      menu: "Animations",
      link: "video",
      data: [
        {
          path: "resources/animations/ch_1_1.mp4",
          title: "The Wonderful World of Science",
          size: "850x480",
          page: 7,
          chapter: "Chapter 1",
        },
        {
          path: "resources/animations/ch_2_1.mp4",
          title: "Diversity in the Living World",
          size: "850x480",
          page: 17,
          chapter: "Chapter 2",
        },
        {
          path: "resources/animations/ch_3_1.mp4",
          title: "The Wonderful World of Science",
          size: "850x480",
          page: 41,
          chapter: "Chapter 3",
        },
        {
          path: "resources/animations/ch_4_1.mp4",
          title: "Diversity in the Living World",
          size: "850x480",
          page: 62,
          chapter: "Chapter 4",
        },
        {
          path: "resources/animations/ch_5_1.mp4",
          title: "Diversity in the Living World",
          size: "850x480",
          page: 78,
          chapter: "Chapter 5",
        },
        {
          path: "resources/animations/ch_6_1.mp4",
          title: "Materials Around Us",
          size: "850x480",
          page: 94,
          chapter: "Chapter 6",
        },
        {
          path: "resources/animations/ch_7_1.mp4",
          title: "Temperature and Its Measurement",
          size: "850x480",
          page: 113,
          chapter: "Chapter 7",
        },
        {
          path: "resources/animations/ch_8_1.mp4",
          title: "A Journey through States of Water",
          size: "850x480",
          page: 127,
          chapter: "Chapter 8",

        },

        {
          path: "resources/animations/ch_9_1.mp4",
          title: "Methods of Separation in Everyday Life",
          size: "850x480",
          page: 140,
          chapter: "Chapter 9",
        },

        {
          path: "resources/animations/ch_10_1.mp4",
          title: "Living Creatures: Exploring their Characteristics",
          size: "850x480",
          page: 156,
          chapter: "Chapter 10",
        },

        {
          path: "resources/animations/ch_11_1.mp4",
          title: "Nature's Treasures",
          size: "850x480",
          page: 179,
          chapter: "Chapter 11",
        },
        {
          path: "resources/animations/ch_12_1.mp4",
          title: "Beyond Earth",
          size: "850x480",
          page: 197,
          chapter: "Chapter 12",
        },

      ],
    },
    "Interactivities.": {
      icon: "fa-users",
      menu: "Activities",
      link: "iframe",
      data: [
        {
          path: "resources/interactivities/mcq/chap_1_mcq_1.html",
          title: "Chapter 1, Activity A",
          size: "1024x1350",
          page: 15,
        },
        {
          path: "resources/interactivities/mtf/chap_1_mtf_2.html",
          title: "Chapter 1, Activity B",
          size: "1024x650",
          page: 16,
        },
        {
          path: "resources/interactivities/tf/chap_1_tf_3.html",
          title: "Chapter 1, Activity C",
          size: "1024x720",
          page: 16,
        },
        {
          path: "resources/interactivities/satq/chap_1_4.html",
          title: "Chapter 1, Activity D",
          size: "1024x1130",
          page: 16,
        },
        {
          path: "resources/interactivities/satq/chap_1_5.html",
          title: "Chapter 1, Activity E",
          size: "1024x1130",
          page: 16,
        },
        {
          path: "resources/interactivities/satq/chap_1_6.html",
          title: "Chapter 1, Activity F",
          size: "1024x600",
          page: 16,
        },







        {
          path: "resources/interactivities/mcq/chap_2_mcq_1.html",
          title: "Chapter 2, Activity A",
          size: "1024x1300",
          page: 35,
        },
        {
          path: "resources/interactivities/tf/chap_2_tf_5.html",
          title: "Chapter 2, Activity E",
          size: "1024x780",
          page: 36,
        },
        {
          path: "resources/interactivities/satq/chap_2_9.html",
          title: "Chapter 2, Activity I",
          size: "1024x1150",
          page: 37,
        },
        {
          path: "resources/interactivities/satq/chap_2_10.html",
          title: "Chapter 2, Activity J",
          size: "1024x1200",
          page: 37,
        },







        {
          path: "resources/interactivities/mcq/chap_3_mcq_1.html",
          title: "Chapter 3, Activity A",
          size: "1024x1300",
          page: 58,
        },
        {
          path: "resources/interactivities/mtf/chap_3_mtf_3.html",
          title: "Chapter 3, Activity C",
          size: "1024x600",
          page: 59,
        },
        {
          path: "resources/interactivities/satq/chap_3_5.html",
          title: "Chapter 3, Activity E",
          size: "1024x1130",
          page: 59,
        },
        {
          path: "resources/interactivities/satq/chap_3_6.html",
          title: "Chapter 3, Activity F",
          size: "1024x1850",
          page: 59,
        },
        {
          path: "resources/interactivities/satq/chap_3_7.html",
          title: "Chapter 3, Activity G",
          size: "1024x1170",
          page: 59,
        },




        {
          path: "resources/interactivities/mcq/chap_4_mcq_1.html",
          title: "Chapter 4, Activity A",
          size: "1024x1250",
          page: 73,
        },
        {
          path: "resources/interactivities/tf/chap_4_tf_3.html",
          title: "Chapter 4, Activity C",
          size: "1024x800",
          page: 73,
        },




        {
          path: "resources/interactivities/mcq/chap_5_mcq_1.html",
          title: "Chapter 5, Activity A",
          size: "1024x1400",
          page: 89,
        },
        {
          path: "resources/interactivities/tf/chap_5_tf_3.html",
          title: "Chapter 5, Activity C",
          size: "1024x780",
          page: 91,
        },
        {
          path: "resources/interactivities/satq/chap_5_4.html",
          title: "Chapter 5, Activity D",
          size: "1024x1300",
          page: 91,
        },
        {
          path: "resources/interactivities/satq/chap_5_5.html",
          title: "Chapter 5, Activity E",
          size: "1024x1500",
          page: 91,
        },
        {
          path: "resources/interactivities/satq/chap_5_6.html",
          title: "Chapter 5, Activity F",
          size: "1024x1000",
          page: 91,
        },




        {
          path: "resources/interactivities/mcq/chap_6_mcq_1.html",
          title: "Chapter 6, Activity A",
          size: "1024x1380",
          page: 106,
        },


        {
          path: "resources/interactivities/satq/chap_6_5.html",
          title: "Chapter 6, Activity E",
          size: "1024x1180",
          page: 107,
        },
        {
          path: "resources/interactivities/satq/chap_6_6.html",
          title: "Chapter 6, Activity F",
          size: "1024x1600",
          page: 108,
        },
        {
          path: "resources/interactivities/satq/chap_6_7.html",
          title: "Chapter 6, Activity G",
          size: "1024x1300",
          page: 108,
        },




        {
          path: "resources/interactivities/mcq/chap_7_mcq_1.html",
          title: "Chapter 7, Activity A",
          size: "1024x1300",
          page: 121,
        },
        {
          path: "resources/interactivities/tf/chap_7_tf_3.html",
          title: "Chapter 7, Activity C",
          size: "1024x850",
          page: 122,
        },
        {
          path: "resources/interactivities/satq/chap_7_5.html",
          title: "Chapter 7, Activity E",
          size: "1024x1600",
          page: 123,
        },
        {
          path: "resources/interactivities/satq/chap_7_6.html",
          title: "Chapter 7, Activity F",
          size: "1024x1530",
          page: 123,
        },
        {
          path: "resources/interactivities/satq/chap_7_7.html",
          title: "Chapter 7, Activity G",
          size: "1024x1000",
          page: 123,
        },



        {
          path: "resources/interactivities/mcq/chap_8_mcq_1.html",
          title: "Chapter 8, Activity A",
          size: "1024x1060",
          page: 136,
        },
        {
          path: "resources/interactivities/mtf/chap_8_mtf_2.html",
          title: "Chapter 8, Activity B",
          size: "1024x650",
          page: 136,
        },
        {
          path: "resources/interactivities/tf/chap_8_tf_4.html",
          title: "Chapter 8, Activity D",
          size: "1024x830",
          page: 136,
        },
      
        {
          path: "resources/interactivities/satq/chap_8_6.html",
          title: "Chapter 8, Activity F",
          size: "1024x1550",
          page: 137,
        },
        {
          path: "resources/interactivities/satq/chap_8_7.html",
          title: "Chapter 8, Activity G",
          size: "1024x1800",
          page: 137,
        },
        {
          path: "resources/interactivities/satq/chap_8_8.html",
          title: "Chapter 8, Activity H",
          size: "1024x1000",
          page: 137,
        },



        {
          path: "resources/interactivities/mcq/chap_9_mcq_1.html",
          title: "Chapter 9, Activity A",
          size: "1024x1300",
          page: 151,
        },
        {
          path: "resources/interactivities/tf/chap_9_tf_4.html",
          title: "Chapter 9, Activity C",
          size: "1024x830",
          page: 152,
        },
        {
          path: "resources/interactivities/satq/chap_9_5.html",
          title: "Chapter 9, Activity E",
          size: "1024x1300",
          page: 153,
        },
        {
          path: "resources/interactivities/satq/chap_9_6.html",
          title: "Chapter 9, Activity F",
          size: "1024x1550",
          page: 153,
        },
        {
          path: "resources/interactivities/satq/chap_9_7.html",
          title: "Chapter 9, Activity G",
          size: "1024x1000",
          page: 153,
        },







        {
          path: "resources/interactivities/mcq/chap_10_mcq_1.html",
          title: "Chapter 10, Activity A",
          size: "1024x1700",
          page: 173,
        },
        {
          path: "resources/interactivities/mtf/chap_10_mtf_2.html",
          title: "Chapter 10, Activity B",
          size: "1024x630",
          page: 174,
        },
        {
          path: "resources/interactivities/tf/chap_10_tf_3.html",
          title: "Chapter 10, Activity C",
          size: "1024x1000",
          page: 174,
        },
        {
          path: "resources/interactivities/satq/chap_10_4.html",
          title: "Chapter 10, Activity D",
          size: "1024x1700",
          page: 174,
        },
        {
          path: "resources/interactivities/satq/chap_10_5.html",
          title: "Chapter 10, Activity E",
          size: "1024x1900",
          page: 174,
        },
        {
          path: "resources/interactivities/satq/chap_10_6.html",
          title: "Chapter 10, Activity F",
          size: "1024x1200",
          page: 175,
        },


        {
          path: "resources/interactivities/mcq/chap_11_mcq_1.html",
          title: "Chapter 11, Activity A",
          size: "1024x1350",
          page: 192,
        },
        {
          path: "resources/interactivities/mtf/chap_11_mtf_2.html",
          title: "Chapter 11, Activity B",
          size: "1024x650",
          page: 193,
        },
        {
          path: "resources/interactivities/tf/chap_11_tf_3.html",
          title: "Chapter 11, Activity C",
          size: "1024x850",
          page: 193,
        },


        {
          path: "resources/interactivities/satq/chap_11_5.html",
          title: "Chapter 11, Activity E",
          size: "1024x1300",
          page: 194,
        },
        {
          path: "resources/interactivities/satq/chap_11_6.html",
          title: "Chapter 11, Activity F",
          size: "1024x1300",
          page: 194,
        },
        {
          path: "resources/interactivities/satq/chap_11_7.html",
          title: "Chapter 11, Activity G",
          size: "1024x1400",
          page: 194,
        },



        {
          path: "resources/interactivities/mcq/chap_12_mcq_1.html",
          title: "Chapter 12, Activity A",
          size: "1024x1350",
          page: 208,
        },
        {
          path: "resources/interactivities/mtf/chap_12_mtf_3.html",
          title: "Chapter 12, Activity C",
          size: "1024x650",
          page: 210,
        },
        {
          path: "resources/interactivities/tf/chap_12_tf_4.html",
          title: "Chapter 12, Activity D",
          size: "1024x850",
          page: 210,
        },


        {
          path: "resources/interactivities/satq/chap_12_5.html",
          title: "Chapter 12, Activity E",
          size: "1024x1350",
          page: 210,
        },
        {
          path: "resources/interactivities/satq/chap_12_6.html",
          title: "Chapter 12, Activity F",
          size: "1024x1600",
          page: 210,
        },
        {
          path: "resources/interactivities/satq/chap_12_7.html",
          title: "Chapter 12, Activity G",
          size: "1024x1000",
          page: 210,
        },






      ],
    },
    // "Games.": {
    //   icon: "fa-users",
    //   menu: "Games",
    //   link: "iframe",
    //   data: [
    // {
    //   path: "",
    //   title: "Coming Soon",
    //   size: "1024x800",
    //   page: "",
    // },
    // {
    //   path: "resources/interactivities/fib/chap_2_fib_1.html",
    //   title: "Chapter 1, Activity A",
    //   size: "1100x900",
    //   page: 22,
    // },
    //   ],
    // },
    // "Test Paper Generator.": {
    //   icon: "fa-users",
    //   menu: "Test Paper Generator",
    //   link: "iframe",
    //   data: [
    // {
    //   path: "",
    //   title: "Coming Soon",
    //   size: "1024x800",
    //   page: "",
    // },
    // {
    //   path: "resources/interactivities/fib/chap_2_fib_1.html",
    //   title: "Chapter 1, Activity A",
    //   size: "1100x900",
    //   page: 22,
    // },
    //   ],
    // },

    zother: [],
  },
};

var TOOLS_OPTIONS = {
  sidebar: {
    activate: true,
    id: "tool-sidebar",
  },
  notes: {
    activate: true,
    id: "ebook-addnote",
  },
  zoomin: {
    activate: true,
    id: "tool-zoom-in",
  },
  zoomout: {
    activate: true,
    id: "tool-zoom-out",
  },
  mode: {
    activate: true,
    id: "tool-bookmode-single-double",
  },
  fullscreen: {
    activate: true,
    id: "tool-fullscreen",
  },
  assetmode: {
    activate: true,
    id: "app-btn-toggleres",
  },
  spotlight: {
    activate: true,
    id: "app-btn-spotlight",
  },
  backgroundmusic: {
    activate: true,
    id: "tool-backgroundmusic",
  },
  pen: {
    activate: true,
    id: "app-tool-pen",
  },
  highlighter: {
    activate: true,
    id: "app-tool-highlight",
  },
  thumbnail: {
    activate: true,
    id: "app-tool-thumbnail",
  },
  glossary: {
    activate: false,
    id: "app-btn-glossary",
  },
  bookmarkslist: {
    activate: true,
    id: "app-list-bookmark",
  },
  highlightsList: {
    activate: true,
    id: "app-list-highlights",
  },
  notesList: {
    activate: true,
    id: "app-list-notes",
  },
};
