import { Users } from "@/types/users";

export const getUsers = async (): Promise<Users[]> => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok){
            throw new Error("Unable to load Staff Directory: " + response.status);
        }

        return await response.json();

    } catch (error) {
        console.error(error);
        return [];
    }
}