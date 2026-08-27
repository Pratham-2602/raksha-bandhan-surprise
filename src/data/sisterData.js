// Single source of truth configuration for sister's surprise website
// Change any text, names, images, or letter contents here!

export const sisterData = {
  // Names
  sisterName: "Shivangi", // Sister's name
  brotherName: "Pratham", // Your name

  // Music URL (local path or fallback URL)
  musicUrl: "/music/background.mp3",

  // Screen 1: Welcome / Loading
  welcomeText: "I made something special for you...",
  welcomeSubtext: "Hold on tight! 🌸",

  // Screen 2: Surprise Question
  questionScreen: {
    badge: "IMAGINE receiving this on Rakshabandhan 🥹❤️",
    title: "I have made something for you...",
    subTitle: "Do you wanna see it?",
    yesBtn: "YES ❤️",
    noBtn: "NO 😏",
    angryResponse: "HOW DARE YOU 😭",
    angrySubtext: "You really thought you could say no?! Try again!",
    tryAgainBtn: "TRY AGAIN 💖"
  },

  // Screen 3: Gift Selection Header
  giftSelection: {
    title: "I have made something for you 🎁",
    subtitle: "Each gift has something special for you... CLICK ON A GIFT!",
    gifts: [
      { id: 'greeting', emoji: '💌', title: 'Gift #1', subtitle: 'Special Rakhi Wishes' },
      { id: 'memories', emoji: '📸', title: 'Gift #2', subtitle: 'Our Best Memories' },
      { id: 'award', emoji: '🏆', title: 'Gift #3', subtitle: 'Your Secret Award' }
    ]
  },

  // Gift 1: Rakhi Greeting
  greeting: {
    tag: "HAPPY Rakshabandhan 🪢✨",
    title: "To the most special sister...",
    photo: "/images/sister.jpg", // Main brother-sister photo!
    openNoteBtn: "Open My Message ❤️",
    shortMessage: "No matter how much we fight, tease each other, or annoy each other, you will always be one of the most important people in my life. Happy Rakshabandhan!",
    footer: "Made with ❤️ for my sister"
  },

  // Gift 2: Memories Scrapbook
  memories: [
    {
      id: 1,
      image: "/images/memory1.jpg",
      caption: "Childhood days together ❤️",
      rotation: "-3deg"
    },
    {
      id: 2,
      image: "/images/memory2.jpg",
      caption: "Rakhi Tilak Moment ✨",
      rotation: "4deg"
    },
    {
      id: 3,
      image: "/images/memory3.jpg",
      caption: "Tying Rakhi with love 🪢",
      rotation: "-2deg"
    },
    {
      id: 4,
      image: "/images/memory4.jpg",
      caption: "Sisterly Blessings 🙏💖",
      rotation: "3deg"
    },
    {
      id: 5,
      image: "/images/memory5.jpg",
      caption: "Our Mumbai Trip 🏰✨",
      rotation: "-4deg"
    },
    {
      id: 6,
      image: "/images/memory6.jpg",
      caption: "Childhood Swag 😎",
      rotation: "3deg"
    },
    {
      id: 7,
      image: "/images/memory7.jpg",
      caption: "Traditional Style 🌸",
      rotation: "-2deg"
    },
    {
      id: 8,
      image: "/images/memory8.jpg",
      caption: "Cutest Little Sister 🥹💖",
      rotation: "4deg"
    }
  ],

  // Gift 3: Sister Award
  award: {
    title: "OFFICIAL CERTIFICATE OF EXCELLENCE",
    awardName: "Best Sister Award 🏆",
    awardedTo: "For being the most amazing, caring, annoying, funny and irreplaceable sister in the entire world.",
    sealText: "OFFICIAL BEST SISTER SEAL",
    signedBy: "Your Brother"
  },

  // Interactive Trait Bubbles ("YOU ARE MY...")
  youAreMy: [
    { text: "My lifelong partner in crime 🕵️‍♀️", delay: "0.1s" },
    { text: "My biggest supporter 📣", delay: "0.3s" },
    { text: "My free therapist 😂", delay: "0.5s" },
    { text: "My personal comedian 🎭", delay: "0.7s" },
    { text: "My childhood bestie 🧸", delay: "0.9s" },
    { text: "My secret keeper 🤫", delay: "1.1s" },
    { text: "My favorite troublemaker 😜", delay: "1.3s" },
    { text: "My family forever ❤️", delay: "1.5s" }
  ],

  // Emotional Letter Page
  letter: {
    heading: "A Letter For You ❤️",
    body: [
      "To my forever best friend,",
      "I'm so grateful that I got you as my sister. We may fight over silly things, annoy each other, and sometimes drive each other crazy, but deep down I know that I can always count on you.",
      "You have been part of so many of my happiest memories. From childhood games to all the little moments we share today, every single memory with you is priceless.",
      "I may not always say it out loud, but I am genuinely lucky to have a sister like you. No matter where life takes us, you will always have the most special place in my heart.",
      "Thank you for being you. Happy Raksha Bandhan!"
    ],
    signOff: "With lots of love,"
  },

  // Final Surprise Screen
  finalSurprise: {
    quote1: "If I could choose my sister again...",
    quote2: "I'd choose YOU. Every single time. ❤️",
    footerText: "Made specially for you by your brother ❤️"
  }
};