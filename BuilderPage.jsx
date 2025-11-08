import React, { useEffect, useState } from 'react';
import { BuilderComponent } from '@builder.io/react';
import './builder-settings.js'; // importante importar tu configuración

export default function BuilderPage({ model = 'page', url = '/' }) {
  const [content, setContent] = useState(null);

  useEffect(() => {
    async function fetchContent() {
      const res = await fetch(
        `https://cdn.builder.io/api/v2/content/${model}?apiKey=328f47e57898413488ad0121eab602ee&userAttributes.urlPath=${url}`
      );
      const data = await res.json();
      setContent(data?.results?.[0]);
    }
    fetchContent();
  }, [model, url]);

  return <BuilderComponent model={model} content={content} />;
}
