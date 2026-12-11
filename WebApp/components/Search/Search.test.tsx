import Search from "@/components/Search/Search";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { expect, describe, it, vi, afterEach, beforeEach, } from "vitest";

//Next.js-Router mock:
const { pushFunction, replaceFunction, backFunction } = vi.hoisted(() => ({
    pushFunction: vi.fn(),
    replaceFunction: vi.fn(),
    backFunction: vi.fn(),
}));
vi.mock("next/navigation", () => ({
    useRouter: () => ({
        push: pushFunction,
        replace: replaceFunction,
        back: backFunction,
    })
}))

describe("Search", () => {
    //restart mock
    beforeEach(() => {
        pushFunction.mockClear(); //restart mock
        replaceFunction.mockClear();
        backFunction.mockClear();
        vi.useFakeTimers(); // enable simulation
    })
    //restart real timer
    afterEach(() => { vi.useRealTimers(); })

    it("displays the searchbar", () => {
        render(<Search scope="admin" />
        )
        expect(screen.getByRole("textbox")).toBeInTheDocument();
    })
    it("displays the placeholder", () => {
        render(<Search scope="admin" />
        )
        expect(screen.getByPlaceholderText("Search...")).toBeInTheDocument();
    });
    it("allows the user to type a search term", () => {
        render(<Search scope="admin" />);

        const searchInput = screen.getByRole("textbox");
        fireEvent.change(searchInput, {
            target: { value: "übung" }
        });
        expect(searchInput).toHaveValue("übung");
    });
    it("pushes after 300ms without further typing, and not before", () => {

        render(<Search scope="all" />)
        const searchInput = screen.getByRole("textbox");
        fireEvent.change(searchInput, {
            target: { value: "übung" }
        });
        expect(pushFunction).not.toHaveBeenCalled();
        act(() => { vi.advanceTimersByTime(300); });
        expect(replaceFunction).toHaveBeenCalledWith("/search?q=%C3%BCbung&scope=all");
    })
    it("resetes the timer when the user continues typing", () => {
        render(<Search scope="all" />)
        const searchInput = screen.getByRole("textbox");
        fireEvent.change(searchInput, {
            target: { value: "üb" }
        });
        act(() => { vi.advanceTimersByTime(200); });
        fireEvent.change(searchInput, {
            target: { value: "ung" }
        });
        act(() => { vi.advanceTimersByTime(200); });
        expect(pushFunction).not.toHaveBeenCalled();

    })
    it("triggers the search after 300ms", () => {
        render(<Search scope="all" />);

        const searchInput = screen.getByRole("textbox");

        fireEvent.change(searchInput, {
            target: { value: "Vorlesung" }, });

        expect(replaceFunction).not.toHaveBeenCalled();
        act(() => {
            vi.advanceTimersByTime(300);  });
        expect(replaceFunction).toHaveBeenCalledWith(
            "/search?q=Vorlesung&scope=all" );
    });


    it("returns to the original page when an automatic search is cleared", () => {
        render(<Search scope="all" />);

        const searchInput = screen.getByRole("textbox");

        fireEvent.change(searchInput, {
            target: { value: "Vorlesung" },  });

        act(() => {
            vi.advanceTimersByTime(300);   });

        fireEvent.change(searchInput, {
            target: { value: "" }, });

        expect(replaceFunction).toHaveBeenLastCalledWith("/");
    });

    it("triggers the search immediately when Enter is pressed", () => {
        render(<Search scope="all" />);

        const searchInput = screen.getByRole("textbox");

        fireEvent.change(searchInput, {
            target: { value: "Vorlesung" },   });
        fireEvent.keyDown(searchInput, { key: "Enter" });

        expect(pushFunction).toHaveBeenCalledWith(
            "/search?q=Vorlesung&scope=all"     );
        expect(replaceFunction).not.toHaveBeenCalled();
    });

    it("does not return to the original page when the query is cleared after Enter", () => {
        render(<Search scope="all" />);

        const searchInput = screen.getByRole("textbox");

        fireEvent.change(searchInput, {
            target: { value: "Vorlesung" },   });
        fireEvent.keyDown(searchInput, { key: "Enter" });
        fireEvent.change(searchInput, {
            target: { value: "" },    });

        expect(backFunction).not.toHaveBeenCalled();
        expect(replaceFunction).not.toHaveBeenCalled();
    });
})




//
// - Wird die Suche sofort ausgelöst, wenn Enter gedrückt wird?
// - Wird dabei die richtige URL übergeben?
// 4. Sonderfälle
// - Wird bei einem leeren Suchfeld keine Suche ausgelöst?
// - Werden Leerzeichen am Anfang und Ende des Suchbegriffs entfernt?