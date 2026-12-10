import { Alert , Button} from "@mui/material";

function ErrorState({message,onRetry, retryMessage}:ErrorStateProps){
    return(
        <>
        <Alert severity ="error">
            {message ?? "An error occurred"}
        </Alert>
        {onRetry && (
        <Button onClick = {onRetry}>
            {retryMessage ?? "Try again"}

        </Button>)}
        </>
    )

}

export default ErrorState;

type ErrorStateProps={
    message?: string
    onRetry?:()=>void;
    retryMessage?: string
}