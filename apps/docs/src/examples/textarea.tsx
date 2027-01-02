"use client";

import { Field, FieldDescription, FieldLabel } from "@wheelshed/ui/field";
import { Textarea } from "@wheelshed/ui/textarea";
import { useState } from "react";

export default function CommentBox({ rows = 3, disabled = false } = {}) {
  const [text, setText] = useState("");
  return (
    <Field className="max-w-80" name="comment">
      <FieldLabel>评论</FieldLabel>
      <Textarea
        value={text}
        onValueChange={setText}
        maxLength={240}
        rows={rows}
        disabled={disabled}
        placeholder="写下你的想法…"
      />
      <FieldDescription className="text-end tabular-nums">{text.length} / 240</FieldDescription>
    </Field>
  );
}
