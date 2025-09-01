'use client'
import Button from "@/components/button";

export default function Static(){
    
    return (
        <div>
            <Button
            name="Submit"
            classN="bg-green-800 text-white p-4 w-100 m-10 cursor-pointer"
            onPress={() => alert('Hello Oned')}
            />
        </div>
    )
}