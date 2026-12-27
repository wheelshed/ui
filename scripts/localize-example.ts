import { format } from "prettier";
import ts from "typescript";

/** Produce standalone examples without shipping a TypeScript parser to the browser. */
export async function localizeExample(source: string, locale: "en" | "zh") {
  const file = ts.createSourceFile(
    "example.tsx",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const edits: { start: number; end: number; text: string }[] = [];
  const replace = (node: ts.Node, text: string) =>
    edits.push({ start: node.getStart(file), end: node.end, text });
  function visit(node: ts.Node) {
    if (
      ts.isParameter(node) &&
      ts.isObjectBindingPattern(node.name) &&
      node.name.elements.length === 1 &&
      node.name.elements[0]!.name.getText(file) === "zh"
    ) {
      replace(node, "");
      return;
    }
    if (ts.isJsxAttribute(node) && node.name.getText(file) === "zh") {
      replace(node, "");
      return;
    }
    if (
      ts.isConditionalExpression(node) &&
      ts.isIdentifier(node.condition) &&
      node.condition.text === "zh"
    ) {
      const result = locale === "zh" ? node.whenTrue : node.whenFalse;
      const parent = node.parent;
      if (ts.isJsxExpression(parent) && ts.isStringLiteral(result)) {
        if (ts.isJsxAttribute(parent.parent)) {
          replace(parent, result.getText(file));
          return;
        }
        if (!/[<>{}&]/.test(result.text) && result.text === result.text.trim()) {
          replace(parent, result.text);
          return;
        }
      }
      replace(node, `(${result.getText(file)})`);
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  let code = source;
  for (const { start, end, text } of edits.reverse())
    code = code.slice(0, start) + text + code.slice(end);
  if (/\bzh\b/.test(code))
    throw new Error(`An untranslated expression remains in ${code.slice(0, 160)}`);
  return format(code, { parser: "typescript", printWidth: 88 });
}
