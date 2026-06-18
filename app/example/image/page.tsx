import Image from "next/image";

//asserts must be impoerted
import imag1 from "@/app/assets/image2.jpg"
export default function ImagePage() {
    return (
        <div>
            Mero Image Page
            <img src="https://www.shutterstock.com/image-photo/analysis-finance-grow-graph-market-600nw-2478761707.jpg"/>

            {/* <Image
            src="https://static.vecteezy.com/system/resources/thumbnails/007/389/853/small/co-working-business-team-consulting-meeting-planning-strategy-and-brainstorming-new-business-project-free-photo.jpg"
            alt="Mero Image"
            height={100}
            width={100}
            /> */}

            <img src="/image1.jpg"/>
            <Image
            src="/image1.jpg"
            alt="Mero Local Image"
            height={100}
            width={200}

            />

            <Image
            src={imag1}
            alt="Mero Imported Image"
            height={100}
            width={200}
            />
        </div>
    );
}