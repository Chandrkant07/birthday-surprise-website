// ============================================================
//  Everything you need to change is in this file.
// ============================================================
const CONFIG = {
  name: 'Name',          // shown on the birthday card
  nickname: 'Nickname',  // shown everywhere else, and on the cake

  // The page stays locked behind the timer until this moment
  birthday: '2027-01-01', // year-month-day
  time: '00:00',          // 24-hour clock
  timezone: '+05:30',     // +05:30 is India

  song: { file: 'audio/song.mp3', title: 'Birthday Waltz', by: 'music box' },

  // The handwritten letter, one line per paragraph.
  // ~~word~~ gets crossed out, like a real pen mistake.
  letter: [
    'Hey you,',
    'Happy birthday!',
    "I sat down to write something really smart here and forgot all of it. So you're getting the ~~simpel~~ simple version.",
    "First of all, who gets born on the 1st of January? The whole world bursts crackers and stays up till midnight, and you get to pretend it's all for you. Honestly, not a bad deal.",
    "You're one of those people who make a boring day fun without even trying. I don't say it enough, so I'm putting it here where you can read it again. Even on days when I've annoyed you. ~~Especialy~~ Especially then.",
    "This year I hope you laugh more, worry less, eat on time, and get every single thing you've been quietly wishing for. You deserve all of it.",
    'Thank you for being such a good friend. Stay exactly this much trouble.',
    'Now go eat some cake. And save me a piece!',
    'Keep growing. I pasand you :)',
    'Your friend',
  ],

  // Put your pictures in the photos folder and change the names here.
  // Use at least 4. Add or remove lines as you like.
  photos: [
    { file: 'photos/1.svg', caption: 'big smile, please' },
    { file: 'photos/2.svg', caption: 'red suits you' },
    { file: 'photos/3.svg', caption: 'the hair flip deserves an award' },
    { file: 'photos/4.svg', caption: 'full festival mood' },
    { file: 'photos/5.svg', caption: 'a corridor? no, a runway' },
    { file: 'photos/6.svg', caption: 'main character' },
    { file: 'photos/7.svg', caption: 'candid done right' },
    { file: 'photos/8.svg', caption: 'hello, birthday person' },
    { file: 'photos/9.svg', caption: 'mirror selfie, 10/10' },
  ],
};
