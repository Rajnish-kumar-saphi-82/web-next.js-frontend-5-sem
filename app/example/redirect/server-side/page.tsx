import ServerAction from "./server-action";

export default function Page(){
    return(
        <div>
            <button onClick={ServerAction}>
                 Click me to tigger server action
            </button>
        </div>
    )
}