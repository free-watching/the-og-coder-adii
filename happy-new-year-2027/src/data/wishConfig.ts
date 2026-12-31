import photo1 from '../assets/photos/photo-1.jpg';
import photo2 from '../assets/photos/photo-2.jpg';
import photo3 from '../assets/photos/photo-3.jpg';

export interface MemoryPhoto {
  id: string;
  /**
   * Embedded photo URL (imported from src/assets/photos/ so Vite bundles it
   * cleanly for Cloudflare Pages). Leave empty to show built-in artwork.
   */
  src: string;
  caption: string;
  tiltDeg: number;
  variant: 'moonlight' | 'lanterns' | 'horizon';
}

export interface WishConfig {
  senderTag: string;
  recipientName: string;
  senderSignature: string;
  year: string;
  prevYear: string;
  introLine1: string;
  introLine2: string;
  noteTitle: string;
  noteParagraph1: string;
  noteParagraph2: string;
  notePostscript: string;
  rocketWishes: {
    id: 'purple' | 'coral' | 'gold';
    label: string;
    color: string;
    burstColors: string[];
    tiltDeg: number;
  }[];
  promisesTitleTop: string;
  promisesTitleBottom: string;
  promises: string[];
  toastLine1: string;
  toastLine2Prefix: string;
  toastSubtext1: string;
  toastSubtext2: string;
  memoriesKicker: string;
  memoriesHeading: string;
  memoriesHeadingItalic: string;
  memories: MemoryPhoto[];
  finalePreludeLines: string[];
  finaleLeadBack: string;
  finaleLine1: string;
  finaleLine2: string;
  finaleSubtitle1: string;
  finaleSubtitle2: string;
}

export const wishConfig: WishConfig = {
  senderTag: 'FROM ADII ❤️',
  recipientName: 'Cutie pie 🧿❤️',
  senderSignature: '— ADII ❤️',
  year: '2027',
  prevYear: '2026',

  introLine1: 'I wanted to be the first to wish you this year,',
  introLine2: 'because 2027 is going to be even better with a friend like you.',

  noteTitle: 'A note for you',
  noteParagraph1:
    'Hey Cutie pie 🧿❤️, thank you for making 2026 so fun and chaotic. Having a friend like you genuinely makes everything better.',
  noteParagraph2:
    'In 2027, I just want more of this: same endless laughs, late-night talks, and good memories together.',
  notePostscript: 'P.S. I sent three more wishes up with it, just for you.',

  rocketWishes: [
    {
      id: 'purple',
      label: 'beautiful beginning',
      color: '#b7a6ff',
      burstColors: ['#ffd97d', '#c5b4ff', '#ffffff', '#94b8ff'],
      tiltDeg: -19,
    },
    {
      id: 'coral',
      label: 'keep shining',
      color: '#ff96a8',
      burstColors: ['#ffd166', '#ff8fa3', '#fff3c4', '#ffcad4'],
      tiltDeg: 0,
    },
    {
      id: 'gold',
      label: 'best days ahead',
      color: '#ffe082',
      burstColors: ['#ffe082', '#fff7d6', '#a8c6ff', '#ffc478'],
      tiltDeg: 19,
    },
  ],

  promisesTitleTop: 'What I promise you',
  promisesTitleBottom: 'in 2027',
  promises: [
    'always got your back',
    'always here for your rants',
    'unlimited laughs & good vibes',
    'same crazy friendship, always',
  ],

  toastLine1: 'My first toast of 2027',
  toastLine2Prefix: 'is to you, ',
  toastSubtext1: 'And to every big dream',
  toastSubtext2: 'waiting for you in 2027.',

  memoriesKicker: "WHAT I'M MANIFESTING",
  memoriesHeading: 'More of these,',
  memoriesHeadingItalic: 'in 2027',

  memories: [
    {
      id: 'memory-1',
      src: photo1,
      caption: 'more random laughs',
      tiltDeg: -2.0,
      variant: 'moonlight',
    },
    {
      id: 'memory-2',
      src: photo2,
      caption: 'zero peace allowed',
      tiltDeg: 1.8,
      variant: 'lanterns',
    },
    {
      id: 'memory-3',
      src: photo3,
      caption: 'always talking nicely',
      tiltDeg: -1.5,
      variant: 'horizon',
    },
  ],

  finalePreludeLines: [
    'Every wish,',
    'every laugh,',
    'every memory,',
    'every chaotic chat...',
  ],
  finaleLeadBack: '...here’s to another awesome year.',
  finaleLine1: 'Happy New Year 2027.',
  finaleLine2: 'Stay awesome, Cutie pie 🧿❤️',
  finaleSubtitle1: 'So glad to have a friend like you',
  finaleSubtitle2: 'walking into 2027.',
};
