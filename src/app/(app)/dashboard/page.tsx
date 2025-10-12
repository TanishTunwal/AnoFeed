//maintina consistency in the code if you are using react hook form use that to toggle as well not 
//like using useState at one place and other react hook form

'use client'
import React, { useCallback, useEffect, useState } from 'react'
import { Message, User } from '@/model/User'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { acceptingMessageSchema } from '@/schemas/acceptingMessageSchema'
import axios, { AxiosError } from 'axios'
import { ApiResponse } from '@/types/apiResponse'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Loader2, RefreshCcw } from 'lucide-react'
import MessageCard from '@/components/MessageCard'

const Dashboard = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setIsLoading] = useState(false)
  const [isSwitchLoading, setISSwitchLoading] = useState(false)

  //optimistic ui - ui updated in frontend and backend changes made in run
  const handleDeleteMessage = (messageId: string) => {
    setMessages(messages.filter((msg) => msg._id !== messageId))
  }

  const {data : session} = useSession()

  const form = useForm({
    resolver : zodResolver(acceptingMessageSchema)
  })

  const {register,watch,setValue} = form

  const acceptMessages = watch('acceptingMessage')

  const fetchAcceptMessage  =  useCallback(async () => {
    setISSwitchLoading(true)
    try {
      const response = await axios.get<ApiResponse>("/api/accepting-messages")
      setValue('acceptingMessage',response.data.isAcceptingMessage ?? false)
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast(axiosError.response?.data.message || 'failed to fetch messages settings')
    } finally {
      setISSwitchLoading(false)
    }
  },[setValue])

  const fetchMessages = useCallback(async (refresh : boolean= false) => {
    setIsLoading(true)
    setISSwitchLoading(false)
    try {
      const response = await axios.get<ApiResponse>('/api/get-messages')
      setMessages(response.data.messages || [])
      if(refresh) {
        toast("Showing Latest Messages")
      }
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast(axiosError.response?.data.message || 'failed to fetch messages settings')
    }finally {
      setISSwitchLoading(false)
      setIsLoading(false)
    }
  },[setIsLoading,setMessages])


  useEffect(() => {
    if(!session || !session.user) return
    fetchMessages()
    fetchAcceptMessage()
  },[session,setValue,fetchAcceptMessage,fetchMessages])

  //handle switch changes
  const handleSwitchChange = async() => {
    try {
      const response = await axios.post<ApiResponse>('/api/accepting-messages',{
        acceptMessages : !acceptMessages
      })
      setValue('acceptingMessage',!acceptMessages)
      toast(response.data.message)
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast(axiosError.response?.data.message || 'failed to fetch messages settings')
    }
  }

  const {username} = session?.user as User ?? ''

  const [profileURL, setProfileURL] = useState<string>('')

  useEffect(() => {
    if (typeof window !== 'undefined' && username) {
      const baseURL = `${window.location.protocol}//${window.location.host}`
      setProfileURL(`${baseURL}/u/${username}`)
    }
  }, [username])

  const copyToClipBoard = () => {
    navigator.clipboard.writeText(profileURL)
    toast("URL copied!")
  }
  if(!session || !session.user) {
    return <div>Please login</div>
  }

  return (
    <div
    className='my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded w-full max-w-6xl'
    >
      <h1
      className='text-4xl font-bold mb-4'
      > User DashBoard</h1>
      <div className='mb-4'>
        <h2
        className='text-lg font-semibold bd-4'
        >Copy your unique link here</h2>{' '}
        <div className='flex items-center'>
          <input 
          type="text"
          value={profileURL}
          disabled
          className='input input-bordered w-full p-2 mr-2' />
          <Button onClick={copyToClipBoard}>copy</Button>
        </div>
      </div>

      <div
      className='mb-4'
      >
        <Switch
        {...register('acceptingMessage')}
        checked={acceptMessages}
        onCheckedChange={handleSwitchChange}
        disabled={isSwitchLoading}
        />

        <span
        className='ml-2'
        >
          Accepting Messages : {acceptMessages ? 'On' : 'Off'}
        </span>
      </div>

      <Separator/>

      <Button
      className='mt-4'
      variant="outline"
      onClick={(e) => {
        e.preventDefault();
        fetchMessages(true)
      }}
      >

      {
        loading ? (
          <Loader2 className='h-4 w-4 animate-spin'/>
        ) : (
          <RefreshCcw className='h-4 w-4' />
        ) 
      }
      </Button>

      <div
      className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-6'
      >
        {messages.length > 0 ?  
        (
          messages.map((msg) => (
            <MessageCard
              key={typeof msg._id === 'string' ? msg._id : undefined}
              message={msg}
              onMessageDelete={handleDeleteMessage}
            />
          ))
        )
        :
        (
          <p>No Message to display.</p>
        )
        }

      </div>

    </div>
  )
}

export default Dashboard