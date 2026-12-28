import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography} from "@mui/material";

// Defines a table column with a header and an accessor to a property of the data object.
function DataTable<T> ({tableTitle, rows, columns}: DataTableProps<T>){
    return(
        <>
        <Typography variant={"h6"}>
            {tableTitle}
        </Typography>

        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        {/* Give each dataset one row in the table */}
                        {columns.map((column)=> (
                            <TableCell key={String(column.accessor)}>
                                {column.header}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row,index)=> (
                      <TableRow key={index}>
                        {/* Give each column in this row one Cell, and read the Value. */}
                            {columns.map((column)=> (
                                <TableCell key={String(column.accessor)}>
                                    {String(row[column.accessor])} 
                                </TableCell>
                                )
                                )}
                    
                      </TableRow>  
                    ))}
                   
                </TableBody> 

            </Table>
        </TableContainer>
        </>
    )
}

export default DataTable;

export type Column<T > ={
    header: string;
    accessor: keyof T;
}

type DataTableProps<T> ={
    tableTitle: string;
    rows: T[];
    columns: Column<T>[];
}

