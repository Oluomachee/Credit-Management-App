import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { getborrowercount, getusercount } from '@/src/actions/actions';
import React from 'react';
import { FaCircleUser } from 'react-icons/fa6';
import { HiOutlineUsers } from "react-icons/hi"
import { PiDesktopThin } from 'react-icons/pi';

const Header = () => {
  // function newuser(){
  //   createuser()
  // }
  return (
    <div className='place-items-center'>
        <Card className='w-sm w-4/5 '>
  <CardHeader>
    <CardTitle></CardTitle>
    <CardDescription></CardDescription>
    <CardAction></CardAction>
  </CardHeader>
  <CardContent className='flex justify-between'>
   <div className='flex'>
     <HiOutlineUsers className='text-5xl text-green-400'/>
     <div>
      <p className='text-sm'>Total Borrowers</p>
     <p className='font-bold text-2xl'>{getborrowercount()}</p>
     </div>
   </div>
    
    <div className='flex'>
      <FaCircleUser className='text-5xl text-green-400'/>
      <div>
        <p className='text-sm'>Members</p>
      <p className='font-bold text-2xl'>{getusercount()}</p>
      </div>
    </div>
    <div className='flex'>
      <PiDesktopThin className='text-5xl text-green-400'/>
      <div>
        <p className='text-sm'>Active Now</p>
      <p className='font-bold text-2xl'>189</p>
      </div>
    </div>
  </CardContent>
  <CardFooter>
  </CardFooter>
</Card>
    </div>
  )
}

export default Header