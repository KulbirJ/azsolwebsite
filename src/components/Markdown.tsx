import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { getImageSize } from '@/lib/images';

export default function Markdown({ children }: { children: string }) {
  return (
    <div className="article prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          // Wide tables scroll inside their own box, so the page never does.
          table: ({ children }) => (
            <div className="my-8 overflow-x-auto border border-rule" role="group" aria-label="Table" tabIndex={0}>
              <table>{children}</table>
            </div>
          ),
          pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
          // Diagrams carry small text, so each one opens at full size.
          img: ({ src, alt }) => {
            if (typeof src !== 'string') return null;
            return (
              <a href={src} className="figure group block no-underline">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt ?? ''}
                  {...getImageSize(src)}
                  loading="lazy"
                  decoding="async"
                  className="my-0! h-auto w-full border border-rule"
                />
                <span className="meta mt-2 block group-hover:text-accent">Open full size</span>
              </a>
            );
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
