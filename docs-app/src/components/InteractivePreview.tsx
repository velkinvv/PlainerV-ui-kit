import React from 'react';
import * as JsxRuntime from 'react/jsx-runtime';
import * as Plainerv from '@velkinvv/plainerv';
import { motion } from 'framer-motion';
import { LiveError, LivePreview, LiveProvider } from 'react-live';
import { JSX_RUNTIME_SCOPE_KEY, transformForLive } from '../lib/liveTransform';

type InteractivePreviewProps = {
  code: string;
};

const InteractivePreview = ({ code }: InteractivePreviewProps) => (
  <LiveProvider
    code={code}
    scope={{ React, motion, [JSX_RUNTIME_SCOPE_KEY]: JsxRuntime, ...Plainerv }}
    transformCode={transformForLive}
  >
    <div className="docs-playground-preview">
      <LivePreview />
    </div>
    <LiveError className="docs-playground-error" />
  </LiveProvider>
);

export default InteractivePreview;
