import DataTable, {type Column} from "@/components/common/DataTable/DataTable";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

type Student = {
    id:number;
    name:string;
    semester: number;
};

const columns =[
    {header: "ID", accessor:"id"},
    {header: "Name", accessor:"name"},
    {header: "Semester", accessor: "semester" }
] satisfies Column<Student>[]; 

const students: Student[] =[
    {id: 1, name: "Anna", semester:3},
    {id: 2, name: "Bob", semester:1},
    {id: 3, name: "Tom", semester:6},

];

describe("DataTable", ()=> {
    it("displays the table title", () => {
       render (
            <DataTable    
                    tableTitle="Studierende"
                    rows={students}
                    columns={columns}
                    />
       )
    expect(screen.getByRole("heading", {name:"Studierende"})
    ).toBeInTheDocument();
} )
    
    it("displays all column headers", ()=> {
        render (
            <DataTable    
                    tableTitle="Studierende"
                    rows={students}
                    columns={columns}
                    />
       )
       expect(screen.getByRole("columnheader", {name:"ID"})).toBeInTheDocument();
       expect(screen.getByRole("columnheader", {name:"Name"})).toBeInTheDocument();
       expect(screen.getByRole("columnheader", {name:"Semester"})).toBeInTheDocument();
    })
    it("displays all rows and their values", ()=>{
        render (
            <DataTable    
                    tableTitle="Studierende"
                    rows={students}
                    columns={columns}
                    />
       )
       expect(screen.getByRole("cell", { name: "Anna"})).toBeInTheDocument();
       expect(screen.getByRole("cell", { name: "Bob" })).toBeInTheDocument();
       expect(screen.getByRole("cell", { name: "Tom" })).toBeInTheDocument();
       expect(screen.getByRole("cell", { name: "2" })).toBeInTheDocument();
       expect(screen.getByRole("cell", { name: "2" })).toBeInTheDocument();



       expect(screen.getAllByRole("row")).toHaveLength(4);
    })
    it("displays the heatheres when there are no rows", ()=> {
        render(
            <DataTable
                tableTitle="Studierende"
                rows={[]}
                columns={columns} />
        );
        expect(screen.getByRole("columnheader", {name: "Name"})).toBeInTheDocument();
        expect(screen.getAllByRole("row")).toHaveLength(1);
    })



});