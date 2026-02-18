'use client';

import { EmojiProvider } from 'react-apple-emojis';
import emojiData from 'react-apple-emojis/src/data.json';

export function EmojiWrapper({ children }: { children: React.ReactNode }) {
  return (
    <EmojiProvider data={emojiData}>
      {children}
    </EmojiProvider>
  );
}
