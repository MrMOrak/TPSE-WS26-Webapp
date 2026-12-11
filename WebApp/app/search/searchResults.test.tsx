import SearchResults from "./searchResults"
import {describe, it, expect, } from "vitest"
import {render, screen, } from "@testing-library/react"

describe("SearchPage", ()=>{
    it ("Displays the title correctly", async() => {
        render(<SearchResults
                q ="some"
                scope="admin"
              />
    );
   expect(screen.getByRole("heading", { name: "Search results" })).toBeInTheDocument();
});
 it("displays the search term", async () => {
   render(<SearchResults
                q ="Vorlesung"
                scope="teaching"
              />
    );
expect(screen.getByText("Search term")).toBeInTheDocument();
expect(screen.getByText("Vorlesung")).toBeInTheDocument();});

  it("displays the search scope", async () => {
    render(<SearchResults
                q ="Vorlesung"
                scope="teaching"
              />
    );
    expect( screen.getByText("Search in")).toBeInTheDocument();
    expect( screen.getByText("teaching")).toBeInTheDocument();

  });

   it("displaysfallback when no search term is provided", async () => {
    render(<SearchResults
                q =""
                scope="teaching"
              />
    );
    expect(screen.getByText("No search term")).toBeInTheDocument();

  });

})
