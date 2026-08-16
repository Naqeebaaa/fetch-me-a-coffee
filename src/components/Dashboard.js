"use client"
import React, { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { fetchuser, updateProfile } from "@/actions/useractions"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';


//dashboard ka data server actions ki help se uodate hoga
//jese hi mera form koi submit kare I wpould want that a function should run
// that updates the data
//Ye dashboard user ka data mongodb se fetch krega aur phir server action ki help se update karega 
//UseEffect page load pr data la raha hai
//handleChange state update kar raha hai
//handleSubmit database update kar raha hjai


const Dashboard = () => {
  const { data: session, update } = useSession()
  const router = useRouter()
  const [form, setForm] = useState({
        name: "",
  email: "",
  username: "",
  profilepic: "",
  coverpic: "",
  razorpayid: "",
  razorpaysecret: "",
  })

  useEffect(() => {
     if (status === "loading") return
  if(session){
    getData()
  } 
  else{
    router.push('/login')
  }

  }, [router, session])

  const getData = async () =>{
    let u= await fetchuser(session.user.name)
    setForm ({
       name: u.name || "",
    email: u.email || "",
    username: u.username || "",
    profilepic: u.profilepic || "",
    coverpic: u.coverpic || "",
    razorpayid: u.razorpayid || "",
    razorpaysecret: u.razorpaysecret || "",
    })

  }

// handleSubmit aur handleChange ko useractions.js mein isliye nahi banaya 
// jaata kyunki unka kaam browser/UI se related hai, jabki useractions.js server-side
//  kaam ke liye hoti hai.

// To separation of concerns hoti hai:

// UI logic → Dashboard.js
// Database/API logic → useractions.js



  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })

  }

  const handleSubmit = async (formData) => {
     console.log("Submitting...")
     console.log(Object.fromEntries(formData))
     let res = await updateProfile(formData, session.user.name)
  
   toast('Profile Updated!', {
 position: "top-right",
 autoClose: 5000,
 hideProgressBar: false,
 closeOnClick: false,
 pauseOnHover: true,
 draggable: true,
 progress: undefined,
 theme: "light",
 transition: Bounce,
 });

    // yahan updateProfile(formData)
  }

  return (
    <>
      <ToastContainer
    position= "top-right"
    autoClose= {5000}
    hideProgressBar= {false}
    closeOnClick= {false}
    pauseOnHover= {true}
    draggable= {true}
    progress= {undefined}
    theme= "light"
    />
    <ToastContainer />

    <div className="min-h-screen text-white flex justify-center py-10 px-4">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-8">
          Welcome to your Dashboard
        </h1>

        <form action={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block mb-2 text-sm">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-gray-700 text-white rounded-md px-4 py-2 outline-none border border-gray-600 focus:border-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full bg-gray-700 text-white rounded-md px-4 py-2 outline-none border border-gray-600 focus:border-blue-500"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block mb-2 text-sm">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full bg-gray-700 text-white rounded-md px-4 py-2 outline-none border border-gray-600 focus:border-blue-500"
            />
          </div>

          {/* Public Profile */}
          <div>
            <label className="block mb-2 text-sm"> profilepic</label>
            <input
              type="text"
              name="profilepic"
              value={form.profilepic}
              onChange={handleChange}
              placeholder="https://yourprofile.com"
              className="w-full bg-gray-700 text-white rounded-md px-4 py-2 outline-none border border-gray-600 focus:border-blue-500"
            />
          </div>

          {/* Cover Picture */}
          <div>
            <label className="block mb-2 text-sm">coverpic</label>
            <input
              type="text"
              name="coverpic"
              value={form.coverpic}
              onChange={handleChange}
              placeholder="Cover image URL"
              className="w-full bg-gray-700 text-white rounded-md px-4 py-2 outline-none border border-gray-600 focus:border-blue-500"
            />
          </div>

          {/* Razorpay ID */}
          <div>
            <label className="block mb-2 text-sm">Razorpay ID</label>
            <input
              type="text"
              name="razorpayid"
              value={form.razorpayid}
              onChange={handleChange}
              placeholder="Razorpay ID"
              className="w-full bg-gray-700 text-white rounded-md px-4 py-2 outline-none border border-gray-600 focus:border-blue-500"
            />
          </div>

          {/* Razorpay Secret */}
          <div>
            <label className="block mb-2 text-sm">Razorpay Secret</label>
            <input
              type="password"
              name="razorpaysecret"
              value={form.razorpaysecret}
              onChange={handleChange}
              placeholder="Razorpay Secret"
              className="w-full bg-gray-700 text-white rounded-md px-4 py-2 outline-none border border-gray-600 focus:border-blue-500"
            />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 transition rounded-md py-2 font-semibold"
          >
            Save
          </button>



        </form>
      </div>
    </div>
    </>
  );
}
export default Dashboard