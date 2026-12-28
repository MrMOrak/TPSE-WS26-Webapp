import Toast from "@/components/common/Toast/Toast"
import {describe,it, expect, vi, beforeEach} from "vitest";
import {render, screen, fireEvent, waitForElementToBeRemoved} from "@testing-library/react";

const onClose= vi.fn();
let rerenderToast: (ui:React.ReactElement)=> void;

describe("Toast", ()=>{
    beforeEach(()=>{
        vi.clearAllMocks();
        const{rerender} = render(
            <Toast
                open={true}
                message={"Your file was deleted succesfully"}
                severity={"success"}
                onClose={onClose}
                duration= {3000}/>
        ); rerenderToast = rerender;
    })
    it("Shows the toast when open is true", ()=> {
        expect(screen.getByRole("alert")).toBeInTheDocument();
    })
    it("Message is displayed",()=>{
        rerenderToast(
            <Toast
                open={false}
                message={"Your file was deleted succesfully"}
                severity={"success"}
                onClose={onClose}
                />
        )
        expect(screen.getByText("Your file was deleted succesfully")).toBeInTheDocument();
    })
    it("The right severity was applied",()=>{
        expect(screen.getByRole("alert")).toHaveClass("MuiAlert-colorSuccess")
    })
    it("The toast will be closed when the cross is clicked", ()=>{
        fireEvent.click(screen.getByRole("button", {name: /close/i}));
        expect(onClose).toHaveBeenCalledTimes(1);
    })
    it("Toast is not displayed when open is false", async () =>{
        const toast = screen.getByRole("alert");
        rerenderToast(
            <Toast
                open={false}
                message={"Your file was deleted succesfully"}
                severity={"success"}
                onClose={onClose}
                duration= {3000}/>
        )
        await waitForElementToBeRemoved(toast);
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    })
})