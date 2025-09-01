'use client'
import Button from "@/components/button";

export default function Login() {
    return <Button
        name="Login"
        classN="bg-blue-800 text-white p-4 w-100 m-10 cursor-pointer"
        onPress={() => alert('Logged iN succesffulyy')}
    />
}