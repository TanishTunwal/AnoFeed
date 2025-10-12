import { getToken } from "next-auth/jwt";
import { NextRequest,NextResponse } from "next/server";

export async function middleware(request : NextRequest) {

    const token = await getToken({req :request})//we created an obj for request
    const url = request.nextUrl

    //redirect are written if has then what
    if(
        token 
        &&
        (
            url.pathname.startsWith('/sign-in') ||
            url.pathname.startsWith('/sign-up') ||
            url.pathname.startsWith('/verify')
        )
    ) {
        return NextResponse.redirect(new URL('/dashboard',request.url))
    }

    if(
        !token 
        &&
        (
            url.pathname.startsWith('/dashboard') 
        )
    ) {

        return NextResponse.redirect(new URL('/sign-in',request.url))
    }

    return NextResponse.next()

}

//paths were we want out file to run
export const config = {
    matcher : [
        '/sign-in',
        '/sign-up',
        '/dashboard/:path*',
        '/verify/:path*'
    ]
}