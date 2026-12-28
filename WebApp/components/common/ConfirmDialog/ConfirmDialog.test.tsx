import ConfirmDialog from "@/components/common/ConfirmDialog/ConfirmDialog"
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitForElementToBeRemoved } from "@testing-library/react";

const onConfirm = vi.fn();
const onCancel = vi.fn();
let rerenderDialog: (ui:React.ReactElement) => void;

describe("ConfirmDialog",()=> {
    beforeEach(()=>{
        vi.clearAllMocks();
        const {rerender} = render(
            <ConfirmDialog
                open={true}
                title={"Upload file"}
                message={"Are you sure you want to upload this file?"}
                onConfirm={onConfirm}
                onCancel={onCancel}
                confirmText={"Confirm"}
                cancelText={"Cancel"}
             />
);
    rerenderDialog = rerender;
})
    it("shows the dialog when open is true", ()=>{
        expect(screen.getByRole("dialog")).toBeInTheDocument();
    })
    it("displays the Dialog title",()=> {
        expect(screen.getByRole("heading", {name: "Upload file"})).toBeInTheDocument();
    })
    it("displays the Dialog content", ()=>{
        expect(screen.getByText("Are you sure you want to upload this file?")).toBeInTheDocument();
})
    it("displays confirm and cancel button", ()=>{
        expect(screen.getByRole("button", {name:"Confirm"})).toBeInTheDocument();
        expect(screen.getByRole("button", {name: "Cancel"})).toBeInTheDocument();
    })
    it("calls onConfirm when confirm button is clicked",()=> {
        fireEvent.click(screen.getByRole("button", {name: "Confirm"}));
        expect(onConfirm).toHaveBeenCalledTimes(1);
    })
    it("calls onCancel whenn cancel button is clicked",() =>{
        fireEvent.click(screen.getByRole("button", {name: "Cancel"}));
        expect(onCancel).toHaveBeenCalledTimes(1)
    })
    it("dialog is not displayed when  open is false", async ()=>{
        const dialog = screen.getByRole("dialog");
        rerenderDialog(
    <ConfirmDialog
        open={false}
        title="Upload file"
        message="Are you sure?"
        onConfirm={onConfirm}
        onCancel={onCancel}
        confirmText="Confirm"
        cancelText="Cancel"
    />
);
        await waitForElementToBeRemoved(dialog); 
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    })





})



      
    
