import EmptyState from "./EmptyState";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";

import {describe, it, expect, vi} from "vitest"
import {render, screen, fireEvent} from "@testing-library/react"


describe("EmptyState", ()=>{
    it ("Displays the message correctly", () => {
        render(<EmptyState
        message = {"No files were found"} />
    );
        expect(screen.getByText("No files were found")).toBeInTheDocument();
   
    })
     it("Shows default message when none is passed", ()=>{
        render(<EmptyState 
        />
    );
        expect(screen.getByText("No data available")).toBeInTheDocument();
    })
})

describe("LoadingState", ()=>{ 
    it ("Displays the message correctly", () => {
        render(<LoadingState message = {"Loading"} />)
        expect(screen.getByText("Loading")).toBeInTheDocument();
    })
    it ("Shows the circular progress", ()=> {
        render(<LoadingState message = {"Loading"} />)
        expect(screen.getByRole("progressbar")).toBeInTheDocument();
    })
    it("Displays the default message", () => {
  render(<LoadingState />);
  expect(screen.getByText("Loading")).toBeInTheDocument();
});
})


describe("ErrorState", ()=>{
const onRetry= vi.fn();
      it ("Displays the message correctly", () => {
        render(<ErrorState
        message = {"Error!"} 
        onRetry = {onRetry}
        retryMessage = {"Try again"}
        />);
        expect(screen.getByRole("alert")).toHaveTextContent("Error!");
    })

    it("Shows a retry button", ()=>{
        render(<ErrorState
        message = {"Error!"} 
        onRetry = {onRetry}
        retryMessage = {"Try again"}
        />
    );
        expect(screen.getByRole("button", {name: "Try again"})).toBeInTheDocument();
    })

    it("calls onRetry when Try again button is clicked", ()=>{
        render(<ErrorState
        message = {"Error!"} 
        onRetry = {onRetry}
        retryMessage = {"Try again"}
        />
    );
        fireEvent.click(screen.getByRole("button", {name: "Try again"}));
        expect(onRetry).toHaveBeenCalledTimes(1);
    })

    it("Doesn´t show a close button when no onRetry is passed", ()=>{
        render(<ErrorState 
        />
    );
        expect(screen.queryByRole("button", {name: "Try again" })).not.toBeInTheDocument();
    })

    it("Doesn´t show a close button when no retryMessage is passed", ()=>{
        render(<ErrorState/>
    );
        expect(screen.queryByRole("button", {name: "Try again"})).not.toBeInTheDocument();
    })


})