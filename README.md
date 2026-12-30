# Birthday Surprise Website 🎂

A red and white scrapbook page for someone's birthday. It stays locked behind a countdown and opens by itself at midnight, with crackers, a song, photos and a handwritten letter.

Plain HTML, CSS and JavaScript. Nothing to install and no build step.

![The countdown and the opening screen](screenshots/countdown.jpg)

## What's inside

- **Countdown** to the birthday, with a big 10-second finish
- **Crackers** that burst on screen, with sound
- **Envelope** that opens to a birthday card
- **Song** on a spinning vinyl record, beside a film strip of photos
- **Calendar** with the birthday circled
- **Letter** that writes itself in handwriting, crossed-out mistakes included
- **Photo booth strip** with your own captions
- **Small gift**, and a cat that judges anyone who says no
- **Cake** with candles to blow out

It works on phones and laptops, and shows less motion to people who ask their device for that.

## Take a look

**The opening:** crackers and the birthday card, the song on vinyl, and the calendar

![The envelope open with crackers bursting, the vinyl record with the song card, and the calendar with the birthday circled](screenshots/opening.jpg)

**Three things to open:** the menu, the handwritten letter, and the photo strip

![The menu with a letter, photos and a gift, the handwritten letter on lined paper, and the photo booth strip](screenshots/letter-and-photos.jpg)

**The ending:** the judging cat, the flowers, and the cake

![A cat asking to try again after saying no, a bouquet of flowers, and a birthday cake with three candles](screenshots/gift-and-cake.jpg)

The people in the pictures are placeholders. Your own photos go there.

## Make it yours

1. **Get a copy:** press **Fork** or **Code → Download ZIP** at the top of this page.
2. **Open `config.js`** and change the name, nickname, date, letter, captions and song title. Everything is in that one file.
3. **Add photos:** put them in the `photos` folder, then change the file names in `config.js` (for example `photos/1.jpg`). About 900 pixels wide keeps the page quick.
4. **Change the song (optional):** put an MP3 in the `audio` folder and change its name in `config.js`.

> **Keep it private:** if you add real photos or a personal letter, use a **private** repository. A fork of a public repository is always public, so download the ZIP and make your own private repository instead.

## See it on your computer

```
python -m http.server 5370
```

Then open one of these:

| Address | What you see |
|---|---|
| `http://localhost:5370` | The real page, with the timer |
| `http://localhost:5370/?preview` | The birthday, right now |
| `http://localhost:5370/?preview=timer` | The last 15 seconds of the timer |

## Put it online

1. Sign in at [vercel.com](https://vercel.com) and choose **Add New → Project**.
2. Pick your repository and press **Deploy**. No settings needed.
3. Send the link without `?preview`.

Any other host for plain web pages works too, such as Netlify or GitHub Pages.

## Good to know

- **Sound needs one tap.** Phones block sound until the screen is touched. Anyone waiting for midnight should press "Wait with music" first.
- **The timer is for fun, not a lock.** Someone who knows about `?preview` can look early.
- **The page asks search engines not to list it.** Anyone with the link can still open it.

## Files

| File | What it does |
|---|---|
| `config.js` | Your names, date, letter, photos and song |
| `index.html` | The page |
| `style.css` | Colours, layout and movement |
| `art.js` | Draws the flowers, bows, cake and cat |
| `main.js` | Timer, crackers, letter and everything you can tap |

## Credits

The flowers and doodles are drawn in code. The song is a music-box arrangement of the Happy Birthday tune, made for this page along with the cracker sounds. The fonts are Playfair Display, Pinyon Script and Reenie Beanie from Google Fonts, under the SIL Open Font License.
