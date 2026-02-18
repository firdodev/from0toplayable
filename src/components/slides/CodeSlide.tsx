'use client';

import { Emoji } from 'react-apple-emojis';
import { CodeSlide as CodeSlideType } from '@/types/slide';

interface Props {
  slide: CodeSlideType;
}

export function CodeSlide({ slide }: Props) {
  const highlightCode = (code: string) => {
    const keywords = ['using', 'public', 'class', 'void', 'float', 'new', 'if', 'else', 'return', 'private', 'protected', 'static', 'readonly', 'const', 'true', 'false', 'null'];
    const types = ['MonoBehaviour', 'Vector2', 'Vector3', 'Input', 'Transform', 'Time', 'UnityEngine', 'string', 'int', 'bool', 'Rigidbody2D', 'KeyCode'];

    let result = code;
    result = result.replace(/"([^"]*)"/g, '<span class="text-yellow-400">"$1"</span>');
    result = result.replace(/(\/\/.*)/g, '<span class="text-gray-500">$1</span>');
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
      result = result.replace(regex, '<span class="text-purple-400">$1</span>');
    });
    types.forEach(type => {
      const regex = new RegExp(`\\b(${type})\\b`, 'g');
      result = result.replace(regex, '<span class="text-accent">$1</span>');
    });
    result = result.replace(/\b(\d+\.?\d*f?)\b/g, '<span class="text-orange-400">$1</span>');
    return result;
  };

  return (
    <div className="flex flex-col h-full px-8 md:px-16 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center flex items-center justify-center gap-3">
        {slide.title}
        <Emoji name="laptop" width={40} />
      </h1>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <div className="bg-card rounded-xl overflow-hidden border border-white/10 shadow-xl">
            <div className="bg-card-alt px-6 py-3 border-b border-white/10 flex items-center gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-muted text-sm font-mono ml-2">{slide.filename}</span>
            </div>
            <pre className="p-6 overflow-x-auto">
              <code
                className="font-mono text-sm md:text-base leading-relaxed text-white/90"
                dangerouslySetInnerHTML={{ __html: highlightCode(slide.code) }}
              />
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
