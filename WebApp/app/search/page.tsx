
import SearchResults from "./searchResults";
import { Suspense } from "react";
import { Typography } from "@mui/material";


type SearchPageProps = {
 searchParams: Promise<{ 
     q?: string;
     scope?: "all" | "teaching" | "admin"; 
  }>;
};


export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Suspense fallback={<Typography>Searching...</Typography>}>
      <SearchResultsWrapper searchParams={searchParams} />
    </Suspense>
  );
}


async function SearchResultsWrapper({ searchParams }: SearchPageProps) {
  const { q, scope } = await searchParams;

  return <SearchResults q={q} scope={scope} />;
}


