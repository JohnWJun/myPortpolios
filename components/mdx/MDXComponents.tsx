import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/ui/Callout";

export const mdxComponents: MDXComponents = {
  Callout,
  h1: (props) => (
    <h1
      className="text-2xl font-bold text-gray-900 mt-12 mb-4 first:mt-0 tracking-tight"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="text-xl font-semibold text-gray-900 mt-10 mb-3 scroll-mt-20 tracking-tight"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="text-base font-semibold text-gray-800 mt-7 mb-2.5 scroll-mt-20"
      {...props}
    />
  ),
  p: (props) => (
    <p className="text-gray-600 leading-7 mb-4 text-[15px]" {...props} />
  ),
  a: (props) => (
    <a
      className="text-primary-600 hover:text-primary-700 underline underline-offset-2 transition-colors"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  ul: (props) => (
    <ul className="list-disc list-outside ml-5 space-y-1.5 mb-4 text-gray-600" {...props} />
  ),
  ol: (props) => (
    <ol className="list-decimal list-outside ml-5 space-y-1.5 mb-4 text-gray-600" {...props} />
  ),
  li: (props) => <li className="text-gray-600 leading-7 text-[15px]" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="border-l-4 border-primary-300 pl-4 py-1 my-6 text-gray-500 italic"
      {...props}
    />
  ),
  code: ({ children, className, ...props }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code
          className="font-mono text-[13px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded border border-blue-100"
          {...props}
        >
          {children}
        </code>
      );
    }
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },
  pre: (props) => (
    <pre
      className="bg-gray-50 border border-gray-200 rounded-xl p-5 overflow-x-auto mb-5 text-sm leading-relaxed"
      {...props}
    />
  ),
  hr: () => <hr className="border-gray-200 my-10" />,
  strong: (props) => <strong className="font-semibold text-gray-900" {...props} />,
  table: (props) => (
    <div className="overflow-x-auto mb-6">
      <table className="w-full text-sm text-left border-collapse" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-gray-200 pb-2 pr-4 text-gray-700 font-semibold text-xs uppercase tracking-wide"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border-b border-gray-100 py-2.5 pr-4 text-gray-500 text-sm" {...props} />
  ),
};
