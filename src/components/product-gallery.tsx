'use client';

import { useState } from 'react';

const screens = ['development', 'board', 'business', 'design', 'automation'] as const;

type Props = {
  language: 'ru' | 'en';
  labels: [string, string, string, string, string];
  descriptions: [string, string, string, string, string];
  enlarge: string;
  caption: string;
};

/** Only the gallery controls are interactive. The product itself is a native Ocean capture. */
export function ProductGallery({ language, labels, descriptions, enlarge, caption }: Props) {
  const [active, setActive] = useState(0);
  const path = '/assets/screens/' + language + '/' + screens[active];
  return (
    <figure className="product-gallery">
      <div className="scene-tabs">
        {screens.map((key, index) => (
          <button key={key} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
            {labels[index]}
          </button>
        ))}
      </div>
      <a
        className="product-shot"
        href={path + '.webp'}
        target="_blank"
        rel="noopener"
        title={enlarge}
        onClick={event => {
          const image = event.currentTarget.querySelector('img');
          if (image?.currentSrc) event.currentTarget.href = image.currentSrc;
        }}
      >
        <picture key={path}>
          <source media="(max-width: 640px)" srcSet={path + '-mobile.webp'} width="920" height="1740" />
          <img src={path + '.webp'} width="2400" height="1632" alt={descriptions[active]} />
        </picture>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M14 4h6v6M20 4l-7 7M4 14v6h6m-6 0 7-7" />
        </svg>
      </a>
      <figcaption><span aria-live="polite">{descriptions[active]}</span> {caption}</figcaption>
    </figure>
  );
}
