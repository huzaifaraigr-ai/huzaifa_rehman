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
     Nayi game: ek poora { ... }, copy karo aur neeche paste karo. */
  games: [
    {
      sample: true,
      title: "Sample Game One",
      tagline: "One short line about the game",
      cover: "media/games/sample-1-cover.svg",          // chaudi tasveer (16:9)
      images: [                                          // game ke andar ki tasveerein
        "media/games/sample-1-a.svg",
        "media/games/sample-1-b.svg",
        "media/games/sample-1-c.svg",
      ],
      description: "SAMPLE TEXT: what the player does, and what makes the game fun.\n\nUse \\n\\n to start a new paragraph like this one.",
      role: "Your role here",
      tools: "Unity, C#",
      platform: "Android",
      year: "",
      video: "",                                         // YouTube link ya "media/videos/file.mp4"
      links: [
        { text: "Google Play", url: "" },
        { text: "Play in browser", url: "" },
      ],
    },
    {
      sample: true,
      title: "Sample Game Two",
      tagline: "This one has a gameplay video inside",
      cover: "media/games/sample-2-cover.svg",
      images: [
        "media/games/sample-2-a.svg",
        "media/games/sample-2-b.svg",
      ],
      description: "SAMPLE TEXT: describe the game here.",
      role: "Your role here",
      tools: "Unity, C#",
      platform: "Android, iOS",
      year: "",
      video: "media/videos/sample.mp4",
      links: [],
    },
    {
      sample: true,
      title: "Sample Game Three",
      tagline: "Copy any card to add a new game",
      cover: "media/games/sample-3-cover.svg",
      images: ["media/games/sample-3-a.svg"],
      description: "SAMPLE TEXT: describe the game here.",
      role: "Your role here",
      tools: "Unity, C#",
      platform: "WebGL",
      year: "",
      video: "",
      links: [],
    },
  ],


  /* ---------- 4. VIDEOS ----------
     video: YouTube ka link, ya media/videos ke andar ki mp4 file.
     cover: khali ho to tasveer khud ban jati hai. */
  videos: [
    { title: "Gameplay", video: "media/videos/gameplay-1.mp4", cover: "" },
    { sample: true, title: "Sample YouTube video", video: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", cover: "" },
    { sample: true, title: "Sample mp4 video",     video: "media/videos/sample.mp4", cover: "" },
  ],


  /* ---------- 5. SCREENSHOTS ----------
     Khari aur chaudi dono tasveerein chalti hain. */
  screenshots: [
    { sample: true, image: "media/screenshots/sample-1.svg", caption: "Sample screenshot 1" },
    { sample: true, image: "media/screenshots/sample-2.svg", caption: "Sample screenshot 2" },
    { sample: true, image: "media/screenshots/sample-3.svg", caption: "Sample screenshot 3" },
    { sample: true, image: "media/screenshots/sample-4.svg", caption: "Sample screenshot 4" },
    { sample: true, image: "media/screenshots/sample-5.svg", caption: "Sample screenshot 5" },
  ],


  /* ---------- 6. 3D MODELS (ya MODS) ----------
     sketchfab: Sketchfab ka link do to model ghuma kar dekha ja sakta hai.
     links: mod ho to yahan download ka link do. */
  models: [
    {
      sample: true,
      title: "Sample Model One",
      tagline: "Character, prop or environment",
      cover: "media/models/sample-1.svg",
      images: ["media/models/sample-1.svg"],
      description: "SAMPLE TEXT: describe the model here.",
      role: "Modeling, texturing",
      tools: "Blender",
      video: "",
      sketchfab: "",                 // "https://sketchfab.com/3d-models/naam-abc123..."
      links: [],
    },
    {
      sample: true,
      title: "Sample Model Two",
      tagline: "Add a turntable video or a Sketchfab link",
      cover: "media/models/sample-2.svg",
      images: ["media/models/sample-2.svg"],
      description: "SAMPLE TEXT: describe the model here.",
      role: "Modeling, texturing",
      tools: "Blender",
      video: "",
      sketchfab: "",
      links: [],
    },
  ],

};
