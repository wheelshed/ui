import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type StateClass<State> = (state: State) => string | undefined;

// Base UI resolves className callbacks after computing the current part's state.
// Keep them lazy so overrides like (state) => state.checked ? "..." : "" work.
export function cn(...inputs: ClassValue[]): string;
export function cn<State>(
  ...inputs: (ClassValue | StateClass<State>)[]
): string | StateClass<State>;
export function cn<State>(...inputs: (ClassValue | StateClass<State>)[]) {
  if (inputs.some((input) => typeof input === "function")) {
    return (state: State) =>
      twMerge(clsx(inputs.map((input) => (typeof input === "function" ? input(state) : input))));
  }
  return twMerge(clsx(inputs));
}
