//yahan pr ye check karna hai ke payment hua hai ya nahi agr haaan
//to done ko true karna hai
import nextResponse from "next/server";
//taake ham response bhej saken

import { validatePaymentVerification  } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDb";
import Razorpay from "razorpay";
import User from "@/models/User";

export const POST = async (req) => { 
    await connectDb()
    let body= await req.formData()
    body = Object.fromEntries(body)
    //isse form data ki entries se ek object ban jaayega jismein saari cheezein hongi

//Check if razorpayOrderId is present on the server
let p = await Payment.findOne({ oid: body.razorpay_order_id })
if(!p){
    return NextResponse.json({success: false, message: "Order ID not found"}, {status: 404})
}

//fetch the secret of the user who is getting the payment
let user = await User.findOne({ username: p.to_user })
const secret =user.razorpaysecret
//verify the payment signature
// objective ye samajhna hai:

// Order create hota hai.
// User payment karta hai.
// Payment ID aur Signature backend ko milti hai.
// Backend signature verify karta hai.
// Database update hoti hai.
let xx = validatePaymentVerification({
    "order_id": body.razorpay_order_id,
    "razorpay_payment_id": body.razorpay_payment_id,
},
     body.razorpay_signature,
     secret)

}
if(xx){
    //Update the payment status
    const updatedPayment = await Payment.findOneAndUpdate({oid: body.razorpay_order_id}, {done: true}, {new: true})
    return NextResponse.redirect(`${process.env.URL}/${updatedPayment.to_user}?paymentdone=true`)
}
else{
    return NextResponse.error("Payment verification failed", {status: 400})
}