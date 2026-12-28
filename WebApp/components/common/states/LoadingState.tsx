import { CircularProgress, Typography } from "@mui/material";

function LoadingState({message}:LoadingStateProps){
    return(
        <>
        <Typography variant ={"body1"}>
            {message ?? "Loading"}
        </Typography>
        <CircularProgress/>
        </>
    )

}

export default LoadingState;
type LoadingStateProps={
    message?: string
}