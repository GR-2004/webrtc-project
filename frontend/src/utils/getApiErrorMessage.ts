import axios from 'axios'

export function getApiErrorMessage(
    error: unknown,
    fallback = 'Something went wrong. Please try again.'
): string {
    if (axios.isAxiosError(error)) {
        const data = error.response?.data
        if (data && typeof data === 'object' && 'message' in data) {
            const msg = (data as { message: unknown }).message
            if (typeof msg === 'string' && msg) return msg
        }
        return error.message || fallback
    }
    if (error instanceof Error) return error.message
    return fallback
}
