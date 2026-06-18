"use client";  //clent-side component

import  {useRouter} from "next/navigation";

export default function Page(){
    const router = useRouter();

    const handleRedirect = () => {
        //logic
        alert("Redirecting to example/image page...");
        router.push("/example/Image");
    }

    return(
        <div>
            <button
             onClick = {handleRedirect}
                className = "border p-2  rounded">
                    Redirect to Example
            </button>
        </div>
    )
}