import { Message } from "@/model/User";

// defines the “shape” of the response object that you plan to send in your APIs.
export interface ApiResponse {
    success : boolean;
    message : string,
    isAcceptingMessage?: boolean,
    messages?: Array<Message>
} 