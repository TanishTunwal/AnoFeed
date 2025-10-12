// //made a bundle no routine from name of auth like this for all
// import { useSession,signIn,signOut } from "next-auth/react"

// export default function Component() {
//   const {data : session} = useSession() // so we wraped sessionprovider so that we can use this to kinda validate user if logged or not
//   //data will be used as session in the code.({data : session})
//   //useSession return this {
//   //   data: Session | null,
//   //   status: "loading" | "authenticated" | "unauthenticated"
//   // }

//   if(session) {
//     return (
//       <>
//        Signed in as {session.user.email} <br/>
//        <button onClick={() => signOut()}>SignOut</button>
//       </>
//     )
//   }

//   return (
//     <>
//     Not signed In <br/>
//     <button onClick={() => signIn()}>Sign In</button>
//     </>
//   )
// }
'use client'
import {zodResolver} from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import Link from "next/link"
 import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { signInSchema } from '@/schemas/signInSchema'
import { signIn } from 'next-auth/react'

function Signin() {
  const router = useRouter()

  //zod implementation
  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues : {
      identifier : '',//email tha
      password : ''
    }
  })

  const onSubmit = async (data : z.infer<typeof signInSchema>) => {
    const result = await signIn('credentials',{
      redirect : false,
      identifier : data.identifier,  // Fixed: removed 's' from 'identifiers'
      password : data.password
    })
    if(result?.error) {
      toast("Incorrect Username or Password, Please Check Again!")
    }

    if(result?.url) {
      router.replace('/dashboard')
    }
  }
  
  return (
    <div
    className='flex justify-center items-center min-h-screen bg-gray-100'
    >
      <div
      className='w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md'
      >
        <div className='text-center'>
          <h1
          className='text-4xl font-extrabold tracking-tight lg:text-5xl mb-6'
          >
            Join AnoFeed
          </h1>
          <p
          className='mb-4'
          >
            Sign-In to start your annonymous adventure
          </p>
        </div>

         <Form {...form}>
          <form 
          onSubmit={form.handleSubmit(onSubmit)}
          className='space-y-6 '
          >
            <FormField
            name="identifier"
            control={form.control}
            render={({field}) => (
              <FormItem>
                <FormLabel>Email/Username</FormLabel>
                <FormControl>
                  <Input 
                  placeholder="email/username" 
                  {...field} 
                  />
                </FormControl>
                <FormMessage /> 
              </FormItem>
            )}
            />

            <FormField
            name='password'
            control={form.control}
            render={({field}) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                  type="password" 
                  placeholder="password" 
                  {...field} 
                  />
                </FormControl>
                <FormMessage /> 
              </FormItem>
            )}
            />

            <Button
            type='submit'
            >
              Sign-In  
            </Button>

          </form>
         </Form>

         <div className='text-center mt-4'>
          <p>
            New user? 
          <Link
          href='/sign-up'
          className='text-blue-600 hover:text-blue-800'
          >
            Sign up here
          </Link>
          </p>
        </div>

      </div>
    </div>
  )
}

export default Signin