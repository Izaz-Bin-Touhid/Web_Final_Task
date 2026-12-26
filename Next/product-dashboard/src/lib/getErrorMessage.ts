import axios from "axios"

// catch er error theke screen e dekhanor message ber kore
export function getErrorMessage(error: unknown): string {

    // backend uttor diyeche (400, 404 ...)
    if (axios.isAxiosError(error) && error.response) {
        const message = error.response.data.message

        // validation error e message ekta array hoy
        if (Array.isArray(message)) {
            return message.join(", ")
        }

        return message
    }

    // backend bondho ba network nai
    return "Cannot connect to the server. Is the backend running?"
}
