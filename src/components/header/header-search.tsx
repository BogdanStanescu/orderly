import { Search } from "lucide-react";
import type { FormEvent } from "react";
import {
  createSearchParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { ROUTES, SEARCH_PARAMETER } from "@/constants/routes";

export const HeaderSearch = () => {
  const navigate = useNavigate();
  const [searchParameters] = useSearchParams();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const searchTerm =
      `${new FormData(event.currentTarget).get(SEARCH_PARAMETER) ?? ""}`.trim();

    navigate({
      pathname: ROUTES.home,
      search: searchTerm
        ? `?${createSearchParams({ [SEARCH_PARAMETER]: searchTerm })}`
        : "",
    });
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="relative hidden max-w-md flex-1 sm:block"
    >
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
      />
      <input
        type="search"
        name={SEARCH_PARAMETER}
        defaultValue={searchParameters.get(SEARCH_PARAMETER) ?? ""}
        placeholder="Search products"
        aria-label="Search products"
        className="h-10 w-full rounded-full border border-line bg-surface pr-4 pl-9 text-sm outline-none focus:border-brand-600 focus:bg-white"
      />
    </form>
  );
};
