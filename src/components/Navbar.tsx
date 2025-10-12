/* eslint-disable react-hooks/rules-of-hooks */
"use client"
import React from 'react'
import Link from 'next/link'
import { useSession,signOut } from 'next-auth/react' //like jwt session
import {User} from 'next-auth'//this user have all session data(if authenticated then avaliable)
import { Button } from './ui/button'

function Navbar() {
    const {data : session}  = useSession()//just tell session activate or not not user details
    const user : User = session?.user as User
  return (
    <nav className="bg-gray-900 px-6 py-4 shadow flex items-center justify-between">
        <div className="flex items-center gap-4">
            <a href="#" className="text-xl font-bold text-white tracking-wide">AnoFeed</a>
        </div>
        <div className="flex items-center gap-4">
            {session ? (
                <>
                    <span className="text-white">
                        Welcome, <span className="font-semibold">{user?.username || user?.email}</span>
                    </span>
                    <Button variant="outline" className="border-white text-black hover:bg-gray-800 text-bold" onClick={() => signOut()}>
                        Logout
                    </Button>
                </>
            ) : (
                <Link href="sign-in">
                    <Button variant="outline" className="border-white text-black hover:bg-gray-800">
                        Login
                    </Button>
                </Link>
            )}
        </div>
    </nav>
  )

}

export default Navbar