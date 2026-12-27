"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "../lib/cn";

export function Field({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="field"
      className={cn("flex min-w-0 w-full flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function FieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      className={cn(
        "font-ws-sans text-sm font-medium text-ws-ink select-none",
        "data-[disabled]:opacity-45",
        className,
      )}
      {...props}
    />
  );
}

export function FieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      className={cn("text-[13px] leading-5 text-ws-muted", className)}
      {...props}
    />
  );
}

export function FieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      className={cn("text-[13px] leading-5 text-ws-danger", className)}
      {...props}
    />
  );
}

export const FieldControl = FieldPrimitive.Control;
export const FieldItem = FieldPrimitive.Item;
export const FieldValidity = FieldPrimitive.Validity;
