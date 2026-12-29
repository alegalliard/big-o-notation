'use client';

import ShikiHighlighter from 'react-shiki';

interface CodeBlockProps {
  code: string;
  lang?: string;
}

export default function CodeBlock({ code, lang = 'tsx' }: CodeBlockProps) {
  return (
    <ShikiHighlighter language={lang} theme="github-dark">
      {code}
    </ShikiHighlighter>
  );
}
