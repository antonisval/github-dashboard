import { useSearchParams } from "react-router";

/**
 * Returns an `updateParam` helper that sets or deletes a single URL search
 * parameter while preserving all other existing parameters.
 *
 * Pass `null` as the value to remove the parameter entirely.
 */
export function useUpdateParam() {
  const [searchParams, setSearchParams] = useSearchParams();

  return function updateParam(key: string, value: string | null) {
    const next = new URLSearchParams(searchParams);
    if (value === null) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };
}
