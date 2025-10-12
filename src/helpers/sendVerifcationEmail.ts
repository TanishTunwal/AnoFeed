import { resend } from "@/lib/resend";
import VerificationEmail from "../../emails/verificationEmails";
import { ApiResponse } from "@/types/apiResponse";
import { render } from "@react-email/render";

export async function sendVerificationEmail(
    email : string,
    username : string,
    verifyCode : string
) : Promise<ApiResponse> {
     try {
        const emailHtml = await render(VerificationEmail({username, otp: verifyCode}));
        await resend.emails.send({
            from : 'onboarding@resend.dev', 
            to : email,
            subject : 'Verification Code',
            html : emailHtml
        })
        return {success :true,message: "Success to send verification email"}
     } catch (error) {
        console.log("Error sending verification email",error);
        return {success :false,message: "Failed to send verification email"}
     }
}