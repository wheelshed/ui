import { Highlight } from "prism-react-renderer";

const theme = { plain: { color: "var(--ws-ink)" }, styles: [] };

export default function Syntax({ code, language }: { code: string; language: string }) {
  return (
    <Highlight theme={theme} code={code} language={language}>
      {({ tokens, getTokenProps }) => (
        <code>
          {tokens.map((line, lineIndex) => (
            <span key={lineIndex}>
              {line.map((token, index) =>
                token.empty ? null : <span key={index} {...getTokenProps({ token })} />,
              )}
              {lineIndex < tokens.length - 1 ? "\n" : null}
            </span>
          ))}
        </code>
      )}
    </Highlight>
  );
}
