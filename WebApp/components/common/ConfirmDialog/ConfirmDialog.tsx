import  {Button, Dialog, DialogTitle, DialogContent, DialogActions} from "@mui/material"

//specify function inputs 
function ConfirmDialog ({open,title,message,onConfirm,onCancel,confirmText,cancelText}:ConfirmDialogProps){
    return(
        <Dialog open = {open}>
        <DialogTitle variant={"h5"}>
            {title}
        </DialogTitle>
        <DialogContent>
            {message}

        </DialogContent>
        <DialogActions>
            
            <Button onClick={onCancel}>
                {cancelText}
            </Button>
            <Button onClick={onConfirm}>
                {confirmText}
            </Button>

        </DialogActions>

        </Dialog>
    )
}

export default ConfirmDialog;

type ConfirmDialogProps ={
    open: boolean;
    title: string;
    message: string;
    onConfirm: ()=> void
    onCancel:()=> void
    confirmText:string;
    cancelText:string;
}