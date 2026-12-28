import { Snackbar, Alert } from "@mui/material";

function Toast( {open, message, severity, onClose, duration}:ToastProps){
    return (
        <Snackbar
            open={open}
            autoHideDuration={duration ?? 5000}
            onClose={onClose}>
            <Alert severity = {severity} onClose = {onClose}>
                {message}
            </Alert>
            </Snackbar>
    )
}
export default Toast; 

export type ToastProps ={
    open:boolean;
    message:string;
    severity: "success" | "error" | "warning" | "info";
    onClose: ()=> void;
    duration?: number;
}