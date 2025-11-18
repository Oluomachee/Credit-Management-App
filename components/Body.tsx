import React from 'react'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card'
import { IoMdSearch } from 'react-icons/io'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Debtorform } from './Debtorform'
import { Columns } from 'lucide-react'
import { DataTable } from '@/app/payments/tablesss'
import columns from '@/app/payments/columns'
import { getborrowerswithloans } from '@/src/actions/actions'

const Body = async() => {
 const data = await getborrowerswithloans()
  return (
    <div className='ml-28'>
        <Card className='w-sm w-8/9 '>
  <CardHeader>
    <CardTitle className='text-2xl'>All Borrowers </CardTitle>
    <CardDescription ></CardDescription>
    <CardAction></CardAction>
  </CardHeader>
  <CardContent className='flex justify-between'>
    <Button  className='text-green-400'>Add Debtor</Button>
   <div className='flex border-2 rounded-sm'>
        <IoMdSearch className='text-4xl'/>
        <Input type='search' placeholder='Search' className='w-sm  border-none' />
        </div>
        <div>
          <p>Sortby Option</p>
        </div>
        
  </CardContent>
  <CardFooter>
    {<DataTable columns={columns} data={data} />}
  </CardFooter>
</Card>
    </div>
  )
}

export default Body