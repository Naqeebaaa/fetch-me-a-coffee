"use client"
import React,{useState} from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import Link from 'next/link'


const Navbar = () => {
  const { data: session } = useSession();
  const [showdropdown, setshowdropdown] = useState(false)


  return (
    <nav className='bg-black text-white flex justify-between items-center px-4 h-16'>
      
      <Link className="logo font-bold" href={"/"}>FetchMeaCoffee</Link>
      {/* <ul className='flex justify-between gap-4'>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>Sign up</li>
        <li>Login</li>
      </ul>*/}

      <div className="relative inline-block">
        {session && ( 
        
        <>
           <button onClick={()=> setshowdropdown(!showdropdown)} 
        // onBlur={()=> {setTimeout(()=> {
        //   setshowdropdown(false);
        // },100);  }} 
         className="inline-flex items-center justify-center text-white mx-2
         bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button">
        Welcome {session.user.email}
          <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m19 9-7 7-7-7"
            /></svg>
        </button>
          <div id="dropdown" 
          className={`absolute left-[130px] mt-2 w-44 bg-white text-black rounded-lg shadow-lg z-50 ${
  showdropdown ? "block" : "hidden"
}`}>
            <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefaultButton">
             <li>
  <Link
    href="/dashboard"
    onClick={() => setshowdropdown(false)}
    className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
  >
    Dashboard
  </Link>
</li>
              <li>
                <Link href={`${session.user.name}`} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Your Page</Link>
              </li>

              <li>
<Link
  href="#"
  onClick={(e) => {
      setshowdropdown(false);
      signOut({ callbackUrl: "/login" });
  }}
>
  Sign out
</Link>              </li>
            </ul>
          </div></>
       )}
       
        
        {session &&
          <button className=' text-white bg-gradient-to-br
        from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 
        focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium 
        rounded-base text-sm px-4 py-2.5 
        text-center leading-5' onClick={() => signOut()}>Logout</button>}
        {!session && <Link href={"/login"}>
          <button className=' text-white bg-gradient-to-br
        from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 
        focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium 
        rounded-base text-sm px-4 py-2.5 
        text-center leading-5'>Login</button></Link>}
      </div>

    </nav>

  )
}

export default Navbar
