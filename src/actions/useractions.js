"use server"

import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDb";
import User from "@/models/User";


///yahan saare function user actions hain

export const initiate = async (amount, to_username, paymentform) => {
    await connectDB();
    //fetch the secret of the user who is getting the payment
    let user = await User.findOne({ username: to_username })
    const secret = user.razorpaysecret
    var instance = new Razorpay({
        key_id: user.razorpayid,
        key_secret: secret
    })


    let options = {
        amount: Number.parseInt(amount),
        currency: "INR",

    }
    let x = await instance.orders.create(options)

    //create a payment object which shows a pending payment in the database

    await Payment.create({ oid: x.id, amount: amount / 100, to_user: to_username, name: paymentform.name, message: paymentform.message })
    return x
}

//ye func users return kar ke dega
export const fetchuser = async (username) => {
    await connectDB();
    let u = await User.findOne({ username: username })
    let user = u.toObject({ flattenObjectIds: true })
    return user
}

//ye fetch karega ki user ne kitne payments receive kiye hain
export const fetchpayments = async (username) => {
    await connectDB();
    //find all payments siretd by decreasing order of amount and flatten object ids
    let p = await Payment.find({ to_user: username, done: true }) // done true matlab jo payment mere account main agaye sirf wohi show honge
        .sort({ amount: -1 })
        .lean();
    return p
}

//to complete the form of dashboard we will make an action
//that will help us to fetch the data of the user and the payments he has received

export const updateProfile = async (data, oldusername) => {
    await connectDB()
     // FormData ko normal JavaScript object mein convert kar rahe hain
    let ndata = Object.fromEntries(data)

  
      // Check kar rahe hain ke user ne username change kiya hai ya nahi
    if (oldusername !== ndata.username) {
    // Agar username change hua hai to check karo
        // ke naya username database mein already kisi user ka to nahi
        let existinguser = await User.findOne({ username: ndata.username })
              // Agar naya username already exist karta hai
        // to profile update nahi karni
        if (existinguser) {
            return { error: "Username already exists" }
        }
    }
    // User ki profile ko new data ke saath update kar rahe hain
    await User.updateOne({email: ndata.email}, ndata)

    
    // User ka username change hone ke baad
    // Payment collection mein bhi purana username replace karna hai
   await Payment.updateMany({to_user: oldusername}, { to_user: ndata.username }
    )
}

