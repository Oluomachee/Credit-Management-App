import React from 'react'
import { Input } from './ui/input'
import { IoMdSearch } from 'react-icons/io'
import { PiHandWaving } from 'react-icons/pi'
import { Button } from './ui/button'
import { logOut } from '@/src/actions/actions'
import prisma from '@/lib/db'



const Searchbar = () => {
  return (
   <div className='flex gap-8 pt-4'>
     <div className='flex justify-between gap-100 '>
       <div>
         <p className='flex text-xl'>Hello{}<PiHandWaving className='text-3xl'/>,</p>
       </div>
        <div className='flex border-2 rounded-sm'>
        <IoMdSearch className='text-4xl'/>
        <Input type='search' placeholder='Search' className='w-sm w-md border-none' />
        </div>
    </div>
    <Button onClick={logOut} className='text-sm '>LogOut</Button> 
   </div>
  )
}

export default Searchbar
