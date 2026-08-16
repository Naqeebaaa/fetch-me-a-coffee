import React from 'react'
import PaymentPage from '@/components/PaymentPage'
import { notFound } from "next/navigation";
import connectdb from '@/db/connectDb'
import User from '@/models/User'
const Username = async ({ params }) => {


//if the username is not found in the database then we will show a 404 page
const checkuser = async () => {
  await connectdb()
  let u = await User.findOne({ username: params.username })
  if(!u) {
   return  notFound()
  }
}
await checkuser()

  return (
   <>
   <PaymentPage username ={params.username} />
   </>
  )

}

export default Username
