import { Typography } from "@mui/material";

function EmptyState({message}:EmptyStateProps){
    return(
        <>
        <Typography variant ={"body1"}>
            {message ?? "No data available"}
        </Typography>
        </>
    )

}

export default EmptyState;

type EmptyStateProps={
    message?: string
}