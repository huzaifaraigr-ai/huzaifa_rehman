# Portfolio: Guide

Site dekhne ke liye `index.html` par double click karo.

| File | Kaam |
|---|---|
| `data.js` | **Sab kuch yahin likha hai**: naam, games, videos, screenshots, models, contact |
| `media/` | Tasveerein aur videos |
| `index.html` | Sirf share preview ke liye, ek dafa badalna hai |
| `style.css` | Rang badalne hon to sab se upar wali lines |
| `app.js` | Is ko mat chero |

## Edit karna

1. `data.js` par right click karo, **Open with > Notepad** (ya VS Code).
2. "quotes" ke andar ka text badlo aur save karo.
3. `index.html` browser mein refresh karo.

Pehle apna naam, role, intro aur contact links badlo. Khali link `""` public site par nahi dikhta.

## Nayi cheez dalna

Hamesha 2 kaam hain: **file folder mein dalo**, phir **`data.js` mein entry likho**.

**Game:** tasveerein `media/games/` mein dalo, phir `games` ke andar ye paste karo:

```js
{
  title: "Game ka naam",
  tagline: "Ek line mein game",
  cover: "media/games/mygame-cover.jpg",
  images: ["media/games/mygame-1.jpg", "media/games/mygame-2.jpg"],
  description: "Game ke bare mein.",
  role: "Aap ka kaam",
  tools: "Unity, C#",
  platform: "Android",
  year: "",
  video: "",
  links: [{ text: "Google Play", url: "https://play.google.com/store/apps/details?id=..." }],
},
```

List ki pehli game upar phone ke andar dikhti hai.

**Video:** YouTube ka link, ya `media/videos/` mein mp4:

```js
{ title: "Gameplay", video: "https://youtu.be/VIDEO-ID", cover: "" },
{ title: "Trailer",  video: "media/videos/trailer.mp4", cover: "" },
```

**Screenshot:** file `media/screenshots/` mein:

```js
{ image: "media/screenshots/shot1.jpg", caption: "Level 1" },
```

**3D model:** tasveer `media/models/` mein, aur `models` ki sample entry copy karo. Sketchfab ka link do to log model ghuma kar dekh sakte hain. Mods dikhane hon to `sections` mein `"3D Models"` ki jagah `"Mods"` likho aur `links` mein download ka link do.

**Hatana:** us ka poora `{ ... },` mita do. Section khali ho to khud chup jata hai.

**SAMPLE ki patti:** `sample: true` hata do to patti bhi hat jati hai.

## Yaad rakho

- Har entry ke baad comma `,` lagao. Site par laal patti aaye to aksar comma ya quote reh gaya hai.
- File ka naam bilkul same likho. GitHub par `Shot1.jpg` aur `shot1.jpg` alag files hain. Naam mein space na rakho.
- Tasveerein jpg rakho, 500 KB se kam ho to site tez khulti hai.
- GitHub website se ek file 25 MB tak upload hoti hai. Bari video YouTube par dalo.
- **Jo file upload karoge wo sab ko dikhegi**, `README.md` bhi. Studio ya kisi aur ka kaam pehle ijazat le kar dalo.

## Pehli dafa publish karna (Git ki zaroorat nahi)

1. [github.com](https://github.com) par sign in karo. Account nahi hai to bana lo.
2. Upar **+ > New repository**. Naam likho, **Public** chuno, phir **Create repository**.
   - Naam `username.github.io` rakho to link chota banta hai: `https://username.github.io/`
   - Koi aur naam, jaise `portfolio`, to link: `https://username.github.io/portfolio/`
3. `index.html` ko Notepad mein kholo. Upar `YOUR NAME`, `GITHUB-USERNAME` aur `REPO-NAME` badlo. Repository ka naam `username.github.io` hai to `/REPO-NAME` ko poora hata do.
4. Repository ke page par **uploading an existing file** dabao.
5. `Portfolio` folder kholo, **andar ki sab cheezein** select kar ke (Ctrl+A) browser mein drag karo. Bahar wala folder nahi, sirf andar ki cheezein. Phir **Commit changes**.
6. **Settings > Pages** kholo. Source: **Deploy from a branch**. Branch: **main**, folder: **/ (root)**. Phir **Save**.
7. 1 se 5 minute baad usi page par aap ka link aa jata hai. Yehi link share karo.

## Baad mein update karna

- **Sirf text:** GitHub par `data.js` kholo, pencil dabao, badlo, **Commit changes**.
- **Nayi tasveer ya video:** GitHub par sahi folder kholo (jaise `media/games`), **Add file > Upload files**, file drag karo, **Commit changes**. Phir `data.js` mein entry likho.

GitHub par edit karo to computer wali `data.js` purani reh jati hai. Behtar hai computer par edit karo, phir `data.js` upload karo. Wo purani ki jagah le leti hai.

Kuch minute mein site update ho jati hai. Purani dikhe to Ctrl+F5 dabao.
