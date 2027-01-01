/* ============================================================
   YAHAN SE POORI WEBSITE EDIT HOTI HAI. Sirf yehi file badlo.

   3 QAIDE:
   1. Text hamesha "quotes" ke andar likho.
   2. Har line aur har { } ke baad comma , lagao.
   3. File ka naam bilkul same likho. Chota/bara harf bhi same
      (GitHub par Game1.jpg aur game1.jpg alag files hain).

   Koi cheez nahi chahiye? Us ko khali "" chor do, wo site par
   nahi dikhegi. Kisi section ki saari entries hata do to poora
   section khud chup jata hai.

   sample: true  =  "SAMPLE" ki patti. Apni cheez dalo to ye line hata do.
   ============================================================ */

window.PORTFOLIO = {

  /* ---------- 1. AAP KI MALOOMAT ---------- */
  name: "Huzaifa Rehman",
  role: "Unity Game Developer",
  intro: "SAMPLE TEXT: write one or two lines about yourself and the games you make.",

  /* url khali "" ho to button public site par nahi dikhta */
  contacts: [
    { text: "Email",    url: "" },   // "mailto:aap@example.com"
    { text: "WhatsApp", url: "" },   // "https://wa.me/923001234567"  (+ aur 0 ke baghair)
    { text: "LinkedIn", url: "" },   // "https://www.linkedin.com/in/aap-ka-naam"
    { text: "YouTube",  url: "" },   // "https://www.youtube.com/@aap-ka-channel"
    { text: "GitHub",   url: "" },   // "https://github.com/aap-ka-username"
  ],


  /* ---------- 2. SECTIONS KE NAAM ---------- */
  sections: {
    games: "Games",
    videos: "Videos",
    screenshots: "Screenshots",
    models: "3D Models",             // Mods dikhane hain? Yahan "Mods" likh do
    contact: "Contact",
  },


  /* ---------- 3. GAMES ----------
     Pehli game sab se upar, phone ke andar dikhti hai.
     Tarteeb: latest release pehle. Nayi game games: [ ke foran neeche paste karo.
     Nayi game: ek poora { ... }, copy karo aur neeche paste karo. */
  games: [
    {   // last update: 2026-12-30
      title: "DIY Joystick: ASMR Art Games",
      tagline: "On Google Play",
      cover: "https://play-lh.googleusercontent.com/pcsb/AEecphYdtr7pq5e5ZCHPlvdBDAgKuBk8cGakhSghwYctIHiUdrOkbcj-vOVFkWxxH7Z7nIty9kJG7QdK1FuFpgubzwS568Pac64=w1024",
      images: [
        "https://play-lh.googleusercontent.com/pcsb/AEecphZwQqki_ABhLyFGl46tZqCpmW7ahEKHA8JmQthETwRkXLk65oe7IoAlZIi3EC1POJgbPYpzwtOoP5FHPT8UR3uk4PmJB5M=w1280",
        "https://play-lh.googleusercontent.com/pcsb/AEecphYvS_CZVbeFzrwStlKvQp9n-puv8bij8cMVFObE0tIjRYaxcQSpJnXZi9Q-wzvgJDg-CJjYhbafYu7UdeGbp-cd3-D_Z2A=w1280",
        "https://play-lh.googleusercontent.com/pcsb/AEecphZSnN_qKa6PX__8oZsxLow3f2-KxqeLSBzpEgmhEHQZJd75i0I7_MiMGO8vuwFVNosY4XoSLEGUwbD9e9BFFLTHav9DYAY=w1280",
        "https://play-lh.googleusercontent.com/pcsb/AEecphY4L70t0imQAjFr4Uf2kZ-0T95fxrknnfJYU1mrrOfRKjorRntf9BInFVD8d_OcOWDUMeThkL8y6tMswGlxL2VE73nyM1g=w1280",
        "https://play-lh.googleusercontent.com/pcsb/AEecphZYJfxApGlTO_PluvcGX79_hmDqMWmxBfo79SpcK9ZwwDh8ww_DRWtl254XIGzVBBI8ZNIXJZhXiS1zO_5f3M_aSp6SgmM=w1280",
      ],
      description: "Build a custom gamepad with spray paint, stencils, marble dipping and stickers.\n\nPublished by Color Game Studio.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.colorsmc.diyjoystickasmrart.games" }],
    },
    {   // last update: 2026-12-28
      title: "Kitchen Bites: Cooking Games",
      tagline: "On Google Play",
      cover: "https://play-lh.googleusercontent.com/tMjAD3G-3h9QaNZ7w6wa5GWIcMVOS98B5-GJ06lDi6Aeeg7oe3Em2ZczzpzYqxnOAc8yVY4yVXwcmtwbK5phsTk=w1024",
      images: [
        "https://play-lh.googleusercontent.com/kbW9_hbth1EBHk3v-Es-poBT9u9ABq5HH81E8i-1F2m2EHecgCqo_DXAK4UiMxrrphVUrD3itIDc7VSet7QJVUQ=w1280",
        "https://play-lh.googleusercontent.com/tjaUEgT0VJfdDZHAxRQ509xCbpNh-SRbhtCpaXA4P81YJNlepAkM5q8hXn23NGq3ySRRb1rz1fy0NQfUBc3g=w1280",
        "https://play-lh.googleusercontent.com/hp9Tav0-hgEUunTbGyipdqSkA5QjInURH9e10Xk7MhgWzHuyz93fxD0n1oYFIHsesR_uZfpHxbddIfVuh_9YL7I=w1280",
        "https://play-lh.googleusercontent.com/p3Wi1inyezzIrdeW-jC4R2IYbUdptP9xl_uFSWXN12amg5Wd2K0Vx-SrBmTdVBPfhHsXsbdpsVUaMs5vB-ob1tg=w1280",
      ],
      description: "Chop, mix, cook and bake, then serve the dishes to hungry customers.\n\nPublished by M/S Phone Games Studio.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.mspgs.kitchen.crunch.bites.cooking.games" }],
    },
    {   // release: 2026-10-19
      title: "Food Grill - Sort Games",
      tagline: "50K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/jMruR0y1VkA789YxiQKFXOSCe1Rhadvb_Vh-EFIv1FU_rQgI19fM-H6cUA2kPKE6pfzU4NDNF_sx8dQEj5j5GQ=w1024",
      images: [
        "https://play-lh.googleusercontent.com/B-harwXxuMU6Lkj1rVye-1LP-FjWghJCyPv1aOYRlxI7rRvqVbP2ke9Nmfs_XUvcy5Hp7KdQsDT93N3QumPAlQ=w1280",
        "https://play-lh.googleusercontent.com/xOBVMVdqKRKU6DJHbLwkk6uR4S7DoCZzN4m-W-GPyzN4IPN_PQiE9c5zarhPiyeu3sPONA8SC39G-f_mK5QyftM=w1280",
        "https://play-lh.googleusercontent.com/ZsGLUP_exV6IYNH9rBKWIPyiREwyMIHHRJ9uIXAy3o63zM2z5xki6TISqaI8-5QI2C3O25mLiyvhg8djQB81aw=w1280",
        "https://play-lh.googleusercontent.com/_iPKmccreeSlQW-kKsvhcNHKv2mUaDP5dL-JiWaOYdrOsQBnHFCVGCRx8LKvCQxPLWAM2E11TQld0C-KiWg5oQ=w1280",
        "https://play-lh.googleusercontent.com/Im7aLE6ymLkrSf8CcLUOpNeSnl2xVR_MMekRvIFiAXNyFpMFidzThTpr1TFTkBQTZrCEw2VGg8ELXcjxkTs9=w1280",
      ],
      description: "A sorting puzzle where you match food items and clear the grill to finish each level.\n\nPublished by M/S Phone Games Studio.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.ma.food.grill.puzzle.sort.games" }],
    },
    {   // release: 2026-10-16
      title: "Fashion Dress Up: Makeup Games",
      tagline: "10K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/gmsaAhPsyB_24yCdNfegokkVOcuxxBXzQSUGvNIP2WIHY4R7mW2SVryeriM3dnEo-QFOvlgtcU-1Jz_MFCuKSw=w1024",
      images: [
        "https://play-lh.googleusercontent.com/DGNP1N93SNWKS30vQIolgjZs21ZyZORuZ1u9PmKhUX_Lp3Hgwb1_njpQdcbDwc7gB0Ry0rizsDs64zkVcdgwqg=w1280",
        "https://play-lh.googleusercontent.com/9rdOznTYvWc4NLhDWv6TfAuRsjFtlgCnT6u4FtAxIv_QdJXnXbJIWbV7MUb_OHkwBVWfIKGJcd_OL02DArtWPOA=w1280",
        "https://play-lh.googleusercontent.com/JkguADN1ug5axT-AeP7lzG99lIP7OMxZ08FOZWrCmPqMtYhI5NvPaPI8jVpqbx3iXKWWe2LwpQ3pPwvtjOOnZA=w1280",
        "https://play-lh.googleusercontent.com/NG4PtasngEbvF4wpydKVwkVLSpc715lmbUDshGWVtd_mHtWFSy9NmcamCeL-BCdMjTFapbP_AjbgvOl0V7Pi=w1280",
        "https://play-lh.googleusercontent.com/wuySnWR40Lx30JRKOdWTe9FciKFeGwsF2xkZKVG5Jc1wH-AJgDCVBTL-OEATQIeAgvo3PBkf1eIuyO3lHkjv=w1280",
      ],
      description: "Create makeup and runway looks as a fashion stylist.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.fashiondressup.makeupgames" }],
    },
    {   // release: 2026-06-23
      title: "Indian Dress Up: Bride Stylist",
      tagline: "100K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/6SdukHmJgrDgT9TuGKi2ZxhdLdiaPX_S3ZgFJHjeUYg_feivlqUNsWoPKDcet5Z0ck_MwN2nMOGfjGMAqjQ-oQ=w1024",
      images: [
        "https://play-lh.googleusercontent.com/O6OaRswfTTJOOLe7fzBsfwwhvx8DHGWXyGykRAlenx-JEbEQ23gSzMDJ-tWkMMzMMO1O5DDBGMCGEBiP-EJC=w1280",
        "https://play-lh.googleusercontent.com/AdwOhIKItXrSEyOSY1n0okHE4DTxMMVWDErVW3YWNnh06FATg4_ybpcnK91PECQ40VeqSpdPC_9fIz-HVqe5bw=w1280",
        "https://play-lh.googleusercontent.com/jrwmRXxS0-NT-pum0SCS2-5IMy0uwHuHu32wLSH3JnebgxkkcgkNans_hTM6iJpzkxhXhm-GzzUAcKIzLuqk868=w1280",
        "https://play-lh.googleusercontent.com/MNO0y1jryzSmKB8NWjuIGUcwOiNDZz1sOttEaa63GwBnoBqZJJMgOAiYL6pYlwofBvIH49azBOWIm234A6mX=w1280",
        "https://play-lh.googleusercontent.com/GgmrsHBUNDBpzlTqooha9Idp_aF9XSktQdDN55LoPNnjlwxjVgiUnAZSg9DIYQL0JhuItsz2AGXbXRhrZuskPjU=w1280",
      ],
      description: "Style a bride from skincare to the final bindi and compete against rival stylists.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.indianbride.dressupfight.games" }],
    },
    {   // release: 2026-06-08
      title: "Dress Up Battle: Left or Right",
      tagline: "1K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/JvVhkvA3NKinK5Xe5h4ROqzum59i8lAB9qcTEbesKfM-Zq69_pR6Tkad8GXbXo4dGSmFnWXnYnls8XOMvMIi=w1024",
      images: [
        "https://play-lh.googleusercontent.com/TsdNCOohMaVyufTx7m5jnvV4b6ALJBwovPa8Bgdyk6GRhDT4M8YiPvO5W8NRUr159yl_Mp4WVGOE5I95OnIlk34=w1280",
        "https://play-lh.googleusercontent.com/fd7Ggo_qKyUvXNCT931mW7H8gVij5NAXIo4gorW3RE6rYH6nsatW3pe9Y-q61bKpZdOroI4u7uShf5qB35soIlc=w1280",
        "https://play-lh.googleusercontent.com/W04dtgCcs6Y5kVY3N94zRAfD10CEW-_oAoHbfItsWbKyFjb_7O0VkBEe2gcnNJo5FEvYA3SJslLzSAlo4hvprA=w1280",
        "https://play-lh.googleusercontent.com/jiY95eikhHp9MlNiVBoWzm2UP25L_K1pP3rwUJJjKcNV5LpfnzCiPxXbaSs1TcSP5p7H7xhp7hLKfcvoGNI0k6k=w1280",
      ],
      description: "Pick left or right to build an outfit and win the fashion battle.\n\nPublished by Color Game Studio.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.color.dressupbattle.leftright.games" }],
    },
    {   // release: 2026-06-07
      title: "Beam Ramp Car Crash 2026",
      tagline: "On Google Play",
      cover: "https://play-lh.googleusercontent.com/z2AIRfcny60jgt-tCnaISdVXOZ5g26OleWnXFC6bU8owMxLytaOQSWLCZ0xOSRWHCrqfS-58ydxHmY3BoXkugA=w1024",
      images: [
        "https://play-lh.googleusercontent.com/y7zDVOOF--5FBp3MQ83Luh8kIEnNUfS1EMxrgKBtHMTa9Zf3EthGgvme529KSDpVQdXgHDluxNvGmoEYQu5WNQ=w1280",
        "https://play-lh.googleusercontent.com/xJGxA9Fn0OIgJeSG4tI9KCxtNjq3b5UmM1qXFWu_DfhNu2pjZBP5pxi6_G8ycuTmBbXE9plHgbjwyBANEheVQC8=w1280",
        "https://play-lh.googleusercontent.com/EoLJqxDY3eeS5uPhetQV2ROYWPKDplaLQS_PN70L6JaeU9oqKUpD8BxkpgAjTVwPJwggID-FQtQwwV-ER72f5w8=w1280",
        "https://play-lh.googleusercontent.com/zI7LIqz0OWgzCU1hzri2Xgh-cXipF_cqBwLwLFdBR-sVDqRjTc19zqgQjwMBVSY4FMKQ0cHsLluHJbhcF36Rng=w1280",
        "https://play-lh.googleusercontent.com/aMfBW91YZr6XIfLluzXvwDeo-SFAngTkEbexrmoZHr-WhuEhvCkPfnE5WbnCiGxpvLf0zULDegsxY1tchYjeeA=w1280",
      ],
      description: "A car crash simulator with giant ramps, obstacle tracks and destruction physics.\n\nPublished by kids fun hub.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunhub.beam_ramp_car_crash_2026" }],
    },
    {   // last update: 2026-05-23
      title: "ASMR Skincare: Glow Makeover",
      tagline: "5K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/vZLVVwGoVbilgBd_xhTSZoKQcgsu-7c6ZRUT1iUmlK4pc6GEYr1RtyxJPrP9GGtrsmwiCEm4hoCjOgQhSnwSCp4=w1024",
      images: [
        "https://play-lh.googleusercontent.com/bX17Q9CUhqxnQaQdr4YPueQz-zkB8Ewdy21gu_foRFtOOsm0-gKhw-Wgac9Cs9BV-Rc4-A83I4shrJzwtu-Y=w1280",
        "https://play-lh.googleusercontent.com/plYDmspYnwCQKcAjbwddWPAGMZx-oF1ZOdcb_mn5F7BZm8fhJ1HleC_1C4dcFrk17gQDKwcf7yFwB0b9-ozN=w1280",
        "https://play-lh.googleusercontent.com/c1AAu0rOeLSCFbvV5AoH0Oxs8QxIwK9nyjGBxJI-ZWRNuPKpLlLpPas98DzIh-i1HanHSlOeeQFo6atqFRh0sxQ=w1280",
        "https://play-lh.googleusercontent.com/taCxaydfSEcob5RMpgKJ6jc7AxFvVhyFMVxpUASXDdIMy627b8Osh66gGOrmCuHDsciZmYSt3MdbdZZpROdbUm4=w1280",
        "https://play-lh.googleusercontent.com/EBUiX_FziDVBH30NBzBxYoWeY8p1ShMfFrSHgjuD5nsR1ma3VEctea-SX5gs89Vg7TNZ2kCPYxFRx1Sc8YYH=w1280",
      ],
      description: "Relaxing skincare steps, from cleansing to face masks, that end in a glowing makeover.\n\nPublished by Color Game Studio.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.colorgames.asmrskincare.makeovergames" }],
    },
    {   // release: 2026-04-26
      title: "Ice Cream Stack-up Runner Game",
      tagline: "1K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/OuiNUSbTPA9mcTAYY9YC79GRopvSbfpOq31tuOihgAnqbY6E9_X6A7kX_eWyjTY2P_-54Y4QqcFfzLDzo8GsCnk=w1024",
      images: [
        "https://play-lh.googleusercontent.com/jo_1u7HDZ7iPgkG1QXNJXG0vGdkYjbq-KaMGU7h1QbWTIuPRKge-Ngce5RLQJLTAiIp9z51uFTq8QysH-AycZGw=w1280",
        "https://play-lh.googleusercontent.com/bLLxeL5r0TeDl-qeTtSo2IqJpRlUOzJ2xDzfg2aTOYdHHkETj2Rjumq00gN-OKoKCOJ3VXKPwqiqNNOJV7KA7Ro=w1280",
        "https://play-lh.googleusercontent.com/ZQaj_cA4D7-3eByZBD83WO3RXP-KkvhH8_7U6vMh_CgOeQggCZu21DGBHq9qNIMXKgrhvr_hck8OTAF6BmBVAE4=w1280",
        "https://play-lh.googleusercontent.com/TcqLI460mY2Jso0KggbxKKGG5Fg0tS8xHOz1am82v1gFHyqx3Sy6hxdxY-QPwXcvtL_-YQbXHCg4l3454NuB=w1280",
        "https://play-lh.googleusercontent.com/4ctH0Z1D3XC_jZ8KZklMLeTwtr33wpKq0oOoxrqxJth9CaGfbnnvj0LKzIUX0_Q-7uCIAsyn6mEDXvagTl5LPg=w1280",
      ],
      description: "Run, collect scoops and toppings, and keep the ice cream stack tall past the obstacles.\n\nPublished by kids fun hub.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunhub.icecreamstackrunner" }],
    },
    {   // release: 2026-03-23
      title: "Coloring Book Kids Paint Game",
      tagline: "On Google Play",
      cover: "https://play-lh.googleusercontent.com/BDivhSCnrbYQC_MXI_4-ncPP6PHkH0WwIJLWzq9_SFEbCcKcYTDor7E5dNqadysX-t684ljfOQuBmlan-3qJ=w1024",
      images: [
        "https://play-lh.googleusercontent.com/Eb6n8CORYqjQomjEdq45UeULTxogrfsU3C19yhBCcUKhy0Pvot_iDMaPpYxk_OfCBTriPKhHDTxneh2fgsn1gA=w1280",
        "https://play-lh.googleusercontent.com/WNLMfTrkWikcdj3trn0dD6DuwOVRKpI-Cflyzlw8lp8cNSetnROahysPR18tDLfDaPDXjcQuIHAu6GFQrXvVAw=w1280",
        "https://play-lh.googleusercontent.com/-fG1mXlXhfgIEH1i2uBZsO1tkAcwOCRYniNZkRCUXCQgF4WgpCjuRttKRMgyTfaJoWNsxRICEKcjNUexytNd=w1280",
        "https://play-lh.googleusercontent.com/TmBYZfOvYL25kdx8hHNgITs9BF6E53woeeQ1Mw1X4mKyEGxxm9-KQDLcKD25ehDxmruRK7b0_0XX0XhRWqKH=w1280",
        "https://play-lh.googleusercontent.com/5PWbZ0xTs7DLqivoDlWpY4dLiiEw14hIE1oARaNNR0JW_-jO5n9zsnIvM1nRtF19cvW-n04lni9tQKDBpvkNTQc=w1280",
      ],
      description: "A colouring book with fruits, animals, birds and sea creatures to paint.\n\nPublished by kids fun hub.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunhub.kids.paint.game" }],
    },
    {   // release: 2026-03-19
      title: "Model Dress Up Fashion Show",
      tagline: "500K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/JsqcwNIfFMnfPwu8Q6x5g7Rv21wLaAMGAS52SOpE28ifod_T936wLAHMxFbzS2v6PrSzswfxn8GQGYy3EFKZEw=w1024",
      images: [
        "https://play-lh.googleusercontent.com/iSjPqVhkU4r9jiK5QAX2DOCmrUO9bf8ZSvjhNsaCiR-6sGxa0ldWAxnsyiyjKl6fwUtH6ALhvcZRgTT52GFIxQ=w1280",
        "https://play-lh.googleusercontent.com/9MaVRj7g3WRg2NVLlykI7pWhLf-I8NegMzlbAdh2ssnpwTlmU_hO3zj_NW2Z5xxxaBdtFq_unhWr-tqvLJqGIzk=w1280",
        "https://play-lh.googleusercontent.com/Q8tZvCJ-OxPlVj2YmCvp2GFbzR0mDXeGn3sT5_QU_K7att_Q3kfwFsM-_9Hg5ZMjD4tl15HR931V1SXS_hx8=w1280",
        "https://play-lh.googleusercontent.com/SKcg2JvHDk-LS_hHuenw2qMeGfqDLIptAGL5G0QQW5kQAoFWujist4IDXKa3Ernlr0M2P-PLATLenzBV3HprRuE=w1280",
        "https://play-lh.googleusercontent.com/kSpYTFKKxOhXJVYR9NX7yci7sXELhb7ltHksaDZyCyyAB4jtadCRLd7sNvLG1PZiHjxjYWLyZTCmGsjBB6vOjg=w1280",
      ],
      description: "Style a model for the runway and take on fashion challenges.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.modeldressup.fashionshow.games" }],
    },
    {   // release: 2025-09-25
      title: "Indian Wedding & Dress Up Game",
      tagline: "10K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/ZA9GxMbTG7zHSyrjCdODtZxPoGsl7kwR7UZoBVpvblh7UtDpt6siQjMszxBYOjjGX3Q0lseiCK_rwVoCPtR3=w1024",
      images: [
        "https://play-lh.googleusercontent.com/O2ZlIgShcD-L4-_Ch9pHRQwZ5Qs3xTfMFKmA-qUURr6WalQA9kOZI6kQdG748j7yMDRBAAUNJvzGGtfvPt-CPw=w1280",
        "https://play-lh.googleusercontent.com/ezOXsrlPvUU8JINWkwKx9KW7Gc058Jb3qq1gMJssj5YNrQIuXGRDiv7fYmdbbMsfQERz7w0ym5eTHnbArNgy=w1280",
        "https://play-lh.googleusercontent.com/9CpIVLYGGinqocrm5E6ctJ3PgP4U5QTccUIMLCUnP2fDbFKwQWBIoA1jGc1wug17FmpZ8PkvgGXzv4GEl4Hc=w1280",
        "https://play-lh.googleusercontent.com/GkCdJpW9FNYrKfPQR6ZJfpVF9MMREE7meIkBolA8_lLGK8W2sj1WD5f5ixry1W8Adfe8T6B9vdNT_L8tRfu0=w1280",
        "https://play-lh.googleusercontent.com/muvdcQoLilr_T8Ds-2ynZdCpEwBGDdG2bjyT7-mWkqX80BqLf0XyOxOSfig4JgiWSIOv98XAzdBdG959psxK=w1280",
      ],
      description: "Style Indian brides and princesses, with a bridal mode for the complete look.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.indian.wedding.dressup.games" }],
    },
    {   // release: 2025-02-05
      title: "Indian Bride Dress up & Makeup",
      tagline: "100K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/0tL_OjzpMEuOdxUue7E2Y3U-0F98wZ9QGNk3WB8XWTqnxQHQAX_ExW-hfViLdsb0ACCQSNrNXe2yl-TdIHFWAA=w1024",
      images: [
        "https://play-lh.googleusercontent.com/Zgad9ROzYQs4KFR4xGK-U_PIglD6SmHkvP15-4inu2iQJocYl6h0fwtZrCKROTqnRB0YLa0py_CexKghNRLIvQ=w1280",
        "https://play-lh.googleusercontent.com/GLjFqVGPwntSGk7ic9Kayg-4dtiHGVD-Rm9N5klPbBCKbuGXK-khsz9-Ej797u5KvzYAScn5tEZgkVkflkyZ=w1280",
        "https://play-lh.googleusercontent.com/vXG-kf8WaKrBn0uJN-zT4hWaqF8rkUGPlGE0x91SW0Tt9v8zW8_y0hVtgAMACQacjK5BG_QkG06ZVx-XtAuZqg=w1280",
        "https://play-lh.googleusercontent.com/pE2dfmdf8cmhIJ8UQ6lHu2EipHS-2VwfV7dQKqTjoSLP-tVucMbdz1hqsC-hQiCqTR3FCOdTPk4qrOUiScy1zw=w1280",
        "https://play-lh.googleusercontent.com/0c-omUe9dIuTPLOAXY6suJZVZeHI1ILo9-wqAlYgD5NjnkD0Q2paZZ1b3gwNuMtrjrgs0rJOqpnzmHivpZ5ZSw=w1280",
      ],
      description: "A wedding salon game with makeup and traditional Indian dresses.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.indianbride.dressup.games" }],
    },
    {   // release: 2024-03-20
      title: "Doll Dress-up & Makeover Games",
      tagline: "1M+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/dzTQGEOyxAXKB47zqM9xPF_m6PKjPVpBFZn4fsjAAlRan1L7axgSBw4jrc3Drzd3NfLMVgahu7sKKdtLTL4ECg=w1024",
      images: [
        "https://play-lh.googleusercontent.com/Rl8q-TolRF0csoynohoLFtKAmp4ZuWX5BDjjIU2Rtdv3KopvGJWP2RUi4-5X2vbQzR-RCsBpKhc4QsMSMMoaOg=w1280",
        "https://play-lh.googleusercontent.com/3UZELoQPTMMz1SjoYuNmNx4WbRN2xVpOMb_RUcicL4pc36GsGy_AkDqFC05u6TEDDFxVu0g6-pzJcI8ZsLVTlw=w1280",
        "https://play-lh.googleusercontent.com/diMAcoB0cehuXN3esvybKEfWIX-3guvzqoXyINYPSwlPomxwecYkLw8sAz8ZEGoTK3KTcxwB-KoZJApVPlTosA=w1280",
        "https://play-lh.googleusercontent.com/ddXCjRfLzcXcosZ5GF0tTYtmJ0Iwn47adty-6t45_76Q_ZdW1LFX8kVxna692WwrfTqKdDrTiuzKfXPs9Mqd=w1280",
        "https://play-lh.googleusercontent.com/yeNq5rs1sfMNTaat7ElxVi8YK5MkRXish289tEUL0agYPRhtxAFLQ6KTU-1ybPpmqONU9DjC5CQmqgOlPOChbg=w1280",
      ],
      description: "Dress up dolls as Indian brides, from makeup and hair to the final outfit.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.indianbridal.dressup.games" }],
    },
    {   // release: 2022-11-17
      title: "Indian Wedding Lehenga Game",
      tagline: "500K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/2p9diNCDoLTud-N-zsNascYshOobVaLbGwu1cL5pWmh9Eoir2-V9SizLJafRFP1LKNIIF2QhTTiaJ2UgRRtQ=w1024",
      images: [
        "https://play-lh.googleusercontent.com/kIAJIdxYqgLHlq52dV95Y0AWtFYkyzh3W_Un-_8X3DFW4r-Vowl3_QvfiS-Y060zjIDlrdQdcxV2SAfT_c9oUw=w1280",
        "https://play-lh.googleusercontent.com/4sKNXQ7gtsqGCoL2KN5QinuPH7eRqQFzg8ucZN415CHUD4hnkMOifTSqaC6Aehc1MGZdIDvPCEE4iV2nRVLPMQ=w1280",
        "https://play-lh.googleusercontent.com/7bzFT4Iyaz5kTnuc2Os0uAiBpmc_wiSOjQkfFR2l-PW97WxSfxAsQ8vaZU1b2TfkZTTc2NGGG5Xn9gvTCobLiQ=w1280",
        "https://play-lh.googleusercontent.com/mQs5GB3plLkgi_hlHH1Ug3n6aXqabW-VZ2nifjFjnP7D3zERatNPqtHWI0CNMb1alVP8705XNrH8-immuINXUw=w1280",
        "https://play-lh.googleusercontent.com/EKKznAgiFk9zKuzhHF2WLAYN4hYwDpKp7ukKJKv9XfLsHXgSGdZp_pv9-_dSXBkxs5MvnsHTWHMCBKmNTZh0Lg=w1280",
      ],
      description: "Prepare an Indian bride for her wedding day with makeup and lehenga designs.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.indianwedding.lehenga.games" }],
    },
    {   // release: 2022-11-03
      title: "Model Fashion Makeover Dressup",
      tagline: "500K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/IuP6zOX1_ISwF2gg0WeqqN5fs2SbXbjXL_PIaB-UbFtO64b_6TsstEd-L9Z-6j1MrNH-GvfdW8lsSPXx1Eu-tw=w1024",
      images: [
        "https://play-lh.googleusercontent.com/0MZWamwJG9wPkLnxI5PWKdf7iXMxedQ5NY4boboXq-DRE8kZl3WvLoV0Lum2tM9d0BcIAIJ2ZFGYoa1dtKBJKw=w1280",
        "https://play-lh.googleusercontent.com/ws0rVM78xMIH3-MWpC2__2uTI2Zu1AxfIva-iTowxDkq5Qwtc2F29F0sLcpOtZ7xU0Ir1pwSpDuZwssJAjrrrTE=w1280",
        "https://play-lh.googleusercontent.com/hK70AO6S8UAwyOCLbEOhH7pdMtaV6kGZn_a5p6P7zrSZv3OxlVlWNoeh6DdTUvVn0not_bStS2RmARpBZZu-n_8=w1280",
        "https://play-lh.googleusercontent.com/8ZXTEdNfAgbFK2zVap1j9LNuC4d2T4BxnumKSDHwgKtTUWcLaSABxyZCTOPnlAQaWWVxEOhh7Qjl-LJITpfyMg=w1280",
        "https://play-lh.googleusercontent.com/8uOGHKNdrD2vrGJjYzYk9In7ir_4gNZZ5kBfKg1Z31VvJpT_jY2R4g00IVabqpUNn7-Vryao_19nywLI8Xo05g=w1280",
      ],
      description: "Give a model a full makeover, then put together an outfit for the show.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.modelfashion.makeoverdressup.games" }],
    },
    {   // release: 2022-10-17
      title: "Wedding Dress Up & Makeup Game",
      tagline: "100K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/n7yxZceFxG5mmQ56EHpx7JZuHTKAzFAJY_jGnrKqSTC_WepNbqABW91T5HNSqrqNl-o3HXblMnafbpNIppRd_x4=w1024",
      images: [
        "https://play-lh.googleusercontent.com/_emw9Qooue6TErQ8ztojEVtcen9pMZaJxRcakTiFA9-ECFFgk32JsJ5-7f57o9URc56WvHdHG_jxe0zToxdiGhI=w1280",
        "https://play-lh.googleusercontent.com/g463vAN3MrE_IhfOFvBlhl5nTdaL0kj-Ixt-bs0dtjwmfen9g3f5V3SzArEz9JtBN2ib117lJuESnrYUbsUilO4=w1280",
        "https://play-lh.googleusercontent.com/HcMrF_O4AZat1LlOTpjLcrNM5xl-XObxXpbwJzgmrXhLq44N12wqNvFSwZDwPLR5MIuuILtRblOL2Ggf9Q8L9Q=w1280",
        "https://play-lh.googleusercontent.com/9RLEBdzxgIQpBRdwryXNF0HxPrxpKSTkn5fWgvQk1SFOAFc3_BbAYU747yFnP9Tqt03B3lTf4qjAjSBludNAVg=w1280",
        "https://play-lh.googleusercontent.com/r4shA478pACP_glCADKT_M-RDgHv5EheasL2pqSpEdTZgLyMVrTAk_oX9J6k2qf3W9Lv0dGxuBRBaoufHGRalgA=w1280",
      ],
      description: "Level based bridal styling with dresses, hairstyles, jewellery and makeup.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.weddingdressup.makeup.games" }],
    },
    {   // release: 2022-09-26
      title: "Indian Bridal Dressup & Makeup",
      tagline: "1M+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/BIkeKfnZxzdrQnf7mGl9Fo3eLiAXmhIEm9nn6Ax7e_FrOtCxz3X6tzpIzMPYaXDdP2FosHmWL8nSnyBUwaqftg=w1024",
      images: [
        "https://play-lh.googleusercontent.com/rwyjb9TU2CDrB1qpnnTnDe7AJXoYEZbFi5P3anOD_cYb-S1dJnFtpkhUzWooli7zkXzxvEmL43ekUBog9gyC=w1280",
        "https://play-lh.googleusercontent.com/wuuVc6WDpsC221msK6XWOZiPlJtcJQWrQ0QcC0LMCIbYugggRveVQ5BEhWV8CpdBu5AWe36nfoyzl9T4tTp2YN4=w1280",
        "https://play-lh.googleusercontent.com/ADo-734QOdmQuDVHic05mrjiiGDajk__K8FCiNYZZ5FUOpoeEE2HqVrwCIGeEuus_MVohpI43VmnHTwDPk8b=w1280",
        "https://play-lh.googleusercontent.com/VWC3Op__LRNsuusVEJ6TotaSh3OU-m0N-s17zqD1aAMfWz0eXxpaRjgPh8j1Nws2MHNG3Ihu-JhUWH21R-9BEA=w1280",
        "https://play-lh.googleusercontent.com/dt8X6R2HrtfJTdtI8CKK6UiFQExygWJMSGOmeJsVBYY_PAnhjfT4uUFgj_QUEDz1qrPqioS9CqOF0X4X-PAc=w1280",
      ],
      description: "Bridal makeup and dress up with sarees, lehengas and casual wear.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.indianbridal.dressupmakeup.games" }],
    },
    {   // release: 2022-09-11
      title: "Model Fashion Spa Salon Games",
      tagline: "100K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/uyQY-xhdiuls_E3MgttrxVya4k2z_UPq31th8d1yXqOvRoPb6hte-TARxx6IOOqQgJ7NahRcsQhitECthZKo2g=w1024",
      images: [
        "https://play-lh.googleusercontent.com/nSSrDzMobFJVL4O-m3RLmjqWJJP3AO9OIs4ZMNM0HLJ41aTWly4Zat7zZRTT1wFPtXyyRybtg4y9rRfBkQHRBnc=w1280",
        "https://play-lh.googleusercontent.com/QRew1keuo8TIIy-ZNCzw7q4yZ4gII4jOg05sF4WCn4lDqLXCKvT28QKYVenobO2LQctnJ2tGb_kHNjQxOfM9Bg=w1280",
        "https://play-lh.googleusercontent.com/SRMNS3fudC1oA04fP-Gvgxwfz1xNzA7oehd9u7NIngPqyOrUH5Ra5fDTdJR_9Y_03JH1wWQqTv2bUbJg9hk7vg=w1280",
        "https://play-lh.googleusercontent.com/kq68FwgQM1lxEKOkINQr0ttsC2aE8gyfPAgbQ4PRTGtKZ7twuY-ZZORQw10vj-mQvrG7Zp7bY8OhbSDk8WMi=w1280",
        "https://play-lh.googleusercontent.com/WrTv-2JWHTr3biXdNhR6avAmQpYAMaJ3Z3gWt9B6Y34xW7IEDv4qJ1CY0LTVIjXDN6oXXlaPKYpQkrjbt1WegQs=w1280",
      ],
      description: "Spa treatments, makeup and dress up for a fashion model.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.modelspasalon.makeupdressup.games" }],
    },
    {   // release: 2022-08-17
      title: "Spa, Makeup & Dress up Games",
      tagline: "500K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/z8m1J26Fqgs-6HP3ceFr52QcH5YphSIm-7Zw3OfJmXJu9_G--xO8JSddLPHz43gyOGtMtvuBqS2GmbdXmaKsWw=w1024",
      images: [
        "https://play-lh.googleusercontent.com/dXaYTqbHwrppV9nja6bmrGHehi805SJdV40FOVGZztBRFRR28bVMfv67mtloHiHDXmp2GVxHi3Nix-ZqZxeKbg=w1280",
        "https://play-lh.googleusercontent.com/7PgQIXy60HESvT7hz1RdUNfzHfbrN0VTlShUoUqChQCEHsinLpNHBTsvvKNGeXd1VwfbLViCjd_D_phGBt-VQg=w1280",
        "https://play-lh.googleusercontent.com/AlUTa2EIK3p41tedRXGXX-_63u9uB6tXC-tKZIfywDMnn7piyyzLienGN3p6CSDud74PhXC4RUoL7L4wp00E=w1280",
        "https://play-lh.googleusercontent.com/ks_CawVgT8Cm1Sy31UuBETh2PCsVmiwrPk8O93pZeCyX3x7GknJIHtCEBJuho4K5fxa_gvbNjNPkc-Nw1NLN=w1280",
      ],
      description: "Spa care, makeup and wedding outfits in one makeover game.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.makeupandspa.dressup.games" }],
    },
    {   // release: 2021-10-25
      title: "Phone Case DIY Make Phone Case",
      tagline: "100K+ downloads on Google Play",
      cover: "https://play-lh.googleusercontent.com/WqnaqkiLuCoGwbh_MQmL9QwdQvAwetIU0-HFLxYSHtO1ovpwh4e2_iT_FFk7GqSlk07ScopeNv46BaaVt6xd=w1024",
      images: [
        "https://play-lh.googleusercontent.com/DXPRZ2WUs1SDsUSoeOEZtlCKX34Nzj_s7vwSUufwe-eh13ssBLDner_UDr2M2phqPlKFUcU4JfZjYUMUbGYuWA=w1280",
        "https://play-lh.googleusercontent.com/vOpSEOrtUmCwM9RI3V-939ER5TBvZkEGa02zTLG-XdvK9oVKy4GJPdVk710XMR1f8USOif4b8WbrWqyIspwMPw=w1280",
        "https://play-lh.googleusercontent.com/5jaUsIyBXxxLLARntUV4JMuheOOfC_W6xwrZhnqrIdTY97BxOHwpk0f0VXLjlTlfkrkYoHdm0vbwJU1F6L2Qzuw=w1280",
        "https://play-lh.googleusercontent.com/SWwSfXq-yeYHdyt-p1EfiMcqdgf_DhygpoVQnputpk_urLqDn9HmMwMayeeAnfgU-hK59KGkJ_v2Gb55zbTJSQ=w1280",
        "https://play-lh.googleusercontent.com/LKU1QoLxiUVcNm0Rk3mhRwxktt_HnqppwQ8pVeEkaUuSf9L497pD2jUTTpzGFV8stQYty9bQagMnm57foMgFhbs=w1280",
      ],
      description: "Design and decorate phone cases with colours, emojis and stickers.\n\nPublished by Kids Fun Media.",
      role: "",                                          // is game mein aap ka kaam
      tools: "",
      platform: "Android",
      year: "",
      video: "",
      links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kidsfunmedia.mobilecase.phonediy.phonecasediy" }],
    },
  ],


  /* ---------- 4. VIDEOS ----------
     video: YouTube ka link, ya media/videos ke andar ki mp4 file.
     cover: khali ho to tasveer khud ban jati hai. */
  videos: [
    { title: "Tiger Makeover",  video: "media/videos/1.mp4", cover: "" },
    { title: "Makeup",          video: "media/videos/2.mp4",         cover: "" },
    { title: "Hair Treatment",  video: "media/videos/3.mp4", cover: "" },
    { title: "Giraffe Makeover", video: "media/videos/4.mp4", cover: "" },
    // NAYI VIDEO: upar wali line copy karo, is line ke upar paste karo, naam aur file/link badlo
  ],


  /* ---------- 5. SCREENSHOTS ----------
     Khari aur chaudi dono tasveerein chalti hain. */
  screenshots: [
    // { image: "media/screenshots/shot1.jpg", caption: "Level 1" },
  ],


  /* ---------- 6. 3D MODELS (ya MODS) ----------
     sketchfab: Sketchfab ka link do to model ghuma kar dekha ja sakta hai.
     links: mod ho to yahan download ka link do. */
  models: [
    // { title: "Model ka naam", tagline: "", cover: "media/models/model1.jpg", images: ["media/models/model1.jpg"], description: "", links: [] },
  ],

};
