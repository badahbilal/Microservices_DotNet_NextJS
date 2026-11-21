"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useState } from "react";

export default function SearchInput() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(
    () => searchParams.get("searchTerm") || ""
  );

  const search = (term: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (term) {
      params.set("searchTerm", term);
    } else {
      params.delete("searchTerm");
    }

    const dest = pathname === "/" ? pathname : "/";
    router.push(`${dest}?${params.toString()}`);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setValue(term);

    if (term === "") {
      search("");
    } else {
      search(term);
    }
  };

  return (
    <InputGroup className="flex w-1/2 items-center rounded-full shadow-sm py-5 bg-background">
      <InputGroupInput
        type="search"
        placeholder="Search..."
        value={value}
        onChange={onChange}
      />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>
  );
}
