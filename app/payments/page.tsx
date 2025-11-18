
import { Borrower, columns } from "./columns"
import { DataTable } from "./tablesss"
import { Loan, LoanStatus } from "@prisma/client/edge"

async function getData(): Promise<Borrower[]> {
  // Fetch data from your API here.
  return [
    {
      name: "John Doe",
      // loans: [
      //   {
      //     amount: 10,
      //     status: LoanStatus.PENDING,

      //   }
      // ],
      address: "53 street",
      id: "728ed52f",
      phone: "08036723456",
      email: "m@example.com",
      notes: ""
    },
    // ...
  ]
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
// id: string
//   name: String
//   phone: String
//   loans: Loan
//   address: String
//   email: string
//   notes: String
//   status: "pending" | "processing" | "success" | "failed"