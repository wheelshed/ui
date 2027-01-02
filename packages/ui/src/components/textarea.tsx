"use client";

import { Field } from "@base-ui/react/field";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

export interface TextareaProps extends Omit<ComponentPropsWithRef<"textarea">, "className"> {
  className?: Field.Control.Props["className"];
  onValueChange?: Field.Control.Props["onValueChange"];
}

export function Textarea({
  className,
  onValueChange,
  value,
  defaultValue,
  disabled,
  name,
  id,
  ...props
}: TextareaProps) {
  return (
    <Field.Control
      data-slot="textarea"
      name={name}
      id={id}
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={onValueChange}
      className={cn(
        "ws-control min-h-24 w-full min-w-0 resize-y px-3 py-2 text-base leading-relaxed placeholder:text-ws-label sm:text-sm",
        className,
      )}
      render={<textarea {...props} />}
    />
  );
}
