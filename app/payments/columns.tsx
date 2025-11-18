"use client"

import { Loan, LoanStatus } from "@prisma/client/edge"
import { ColumnDef } from "@tanstack/react-table"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Borrower = {
  id: string
  name: string
  phone: string | null
  // loans: [
  //   {
  //     amount: number
  //     status: LoanStatus
  //   },
  // ],
  address: string
  email: string | null
  notes: string | null
}
export const columns: ColumnDef<Borrower>[] = [
  {
    accessorKey: "id",
    header: "Serial number",
  },
  {
    accessorKey: "name",
    header: "Name of Borrower",
  },
  {
    accessorKey: "phone",
    header: "Phone number",
  },
  // {
  //   accessorKey: "loans",
  //   header: "Loans",
  //   cell: ({ row }) => {
  //     const loans = row.original.loans
  //     return <div>
  //       loans
  //     </div>
  //   }
  // },
  {
    accessorKey: "address",
    header: "Home Address",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "notes",
    header: "Note",
  },
]
export default columns