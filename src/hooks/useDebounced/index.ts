import { useState, useEffect } from "react";

interface UseDebouncedValueProps<T> {
   value: T;
   delay: number;
   callback: (debouncedValue: T) => void;
}

export function useDebounced<T>({
   value,
   delay,
   callback,
}: UseDebouncedValueProps<T>) {
   const [isPending, setIsPending] = useState(false);

   useEffect(() => {
      if (!value) return;
      setIsPending(true);
      const handler = setTimeout(() => {
         callback(value);
         setIsPending(false);
      }, delay);

      return () => {
         clearTimeout(handler);
         setIsPending(false);
      };
   }, [value]);

   return { isPending };
}
