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
    {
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
    {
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
    {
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
    {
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
    {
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
    {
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
    {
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
    {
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
    {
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
    {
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
    {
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
    {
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
