import NextAuth from 'next-auth'
//import AppleProvider from 'next-auth/providers/apple'
//import FacebookProvider from 'next-auth/providers/facebook'
//import GoogleProvider from 'next-auth/providers/google'
//import EmailProvider from 'next-auth/providers/email'
import GitHubProvider from "next-auth/providers/github";
import mongoose from "mongoose";
import User from '@/models/User';
import Payment from '@/models/Payment';
import connectDB from '@/db/connectDb';


export const authoptions= NextAuth({
    providers: [
  GitHubProvider({
    clientId: process.env.GITHUB_ID,
    clientSecret: process.env.GITHUB_SECRET
  }),

    // OAuth authentication providers...
    {/*AppleProvider({
      clientId: process.env.APPLE_ID,
      clientSecret: process.env.APPLE_SECRET
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_ID,
      clientSecret: process.env.FACEBOOK_SECRET
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET
    }),
    // Passwordless / email sign in
    EmailProvider({
      server: process.env.MAIL_SERVER,
      from: 'NextAuth.js <no-reply@example.com>'
    }),*/}
  ],
  //ab e.g user logs in from github we use this signin callback
  //to store its data in the database
  callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
await connectDB();
    if(account.provider == "github"){
  //check if the user already exists in the db for that we making models

const currentUser = await User.findOne({ email: user.email  })
if(!currentUser){
   
  //if user does not exist we create a new user in the db
  const newUser = await  User.create({
    email: user.email,
    username: user.email.split("@")[0],
  })
 
}
else{
  user.name = currentUser.username
  
}
return true
  }
},
 async session({ session, user, token }) {
   await connectDB();
  const dbUser = await User.findOne({email: session.user.email})

     session.user.name = dbUser.username
     return session
    },
  }
}) 
export {authoptions as GET, authoptions as POST}