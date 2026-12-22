import axios from "axios";

export function getApiErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        console.log("DATA ERROR:", error.response?.data);
        console.log("STATUS ERROR:", error.response?.status);

        const message = error.response?.data?.message;

        if (Array.isArray(message)) {
            return message.join(", ");
        }

        if (typeof message === "string") {
            return message;
        }
    }

    return "Terjadi Kesalahan Pada Server. Silakan Coba Lagi";
}