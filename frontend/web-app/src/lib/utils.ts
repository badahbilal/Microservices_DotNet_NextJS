import { format } from "date-fns";

export { cn } from "cn";

export function toDatetimeLocal(date: string) {
  return format(new Date(date), "yyyy-MM-dd'T'HH:mm");
}

export function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
  fn: T,
  delay: number
) {
  let timeout: ReturnType<typeof setTimeout>;

  const debounced = (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };

  debounced.cancel = () => clearTimeout(timeout);

  return debounced;
}

export const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
