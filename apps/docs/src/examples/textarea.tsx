"use client";

import { Field, FieldDescription, FieldLabel } from "@wheelshed/ui/field";
import { Textarea } from "@wheelshed/ui/textarea";
import { useState } from "react";

export default function CommentBox({ rows = 3, disabled = false, zh = false } = {}) {
  const [text, setText] = useState("");
  return (
    <Field className="max-w-80" name="comment">
      <FieldLabel>{zh ? "评论" : "Comment"}</FieldLabel>
      <Textarea
        value={text}
        onValueChange={setText}
        maxLength={240}
        rows={rows}
        disabled={disabled}
        placeholder={zh ? "写下你的想法…" : "Add a comment…"}
      />
      <FieldDescription className="text-end tabular-nums">{text.length} / 240</FieldDescription>
    </Field>
  );
}
