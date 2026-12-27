"use client";

import { Form as FormPrimitive } from "@base-ui/react/form";
import { cn } from "../lib/cn";

export type FormProps<Values extends Record<string, unknown> = Record<string, unknown>> =
  FormPrimitive.Props<Values>;

export function Form<Values extends Record<string, unknown>>({
  className,
  ...props
}: FormProps<Values>) {
  return (
    <FormPrimitive
      data-slot="form"
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    />
  );
}
