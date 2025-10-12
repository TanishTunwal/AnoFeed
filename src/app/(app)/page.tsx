"use client"
import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import messages from "@/message.json"

function page() {
  return (
    <main className="flex-grow flex flex-col items-center justify-center px-4 py-12">
      <section className="w-full max-w-xl text-center">
      <h1 className="text-4xl font-bold mb-4">Anofeed</h1>
      <p className="mt-4 text-base text-gray-600">
        Welcome to ANofeed, your personalized feed for everything you need. Stay updated, stay informed.
      </p>
      </section>
    <Carousel
       plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
      className="w-full max-w-xs"
      
    >
      <CarouselContent>
        {
          messages.map((message,index) => (
            <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardHeader>
                  {message.title}
                </CardHeader>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-2xl font-semibold">{message.content}</span>
                </CardContent>
                <CardFooter>
                  {message.received}
                </CardFooter>
              </Card>
            </div>
          </CarouselItem>
          ))
        }
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
    </main>
  )
}

export default page