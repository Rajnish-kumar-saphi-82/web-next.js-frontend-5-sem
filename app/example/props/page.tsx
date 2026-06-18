
export default function PropsPage(){
    const name="Mero Naam"
    return(
        <div>
            <ParentComponent name="name"/>
            {/* <ParentComponent name="Naya name"/> */}
        </div>
    );
}

//{props}: {props type}

function ParentComponent(
    {name}: {name: string}
){
    return(
        <div className="border p-2">
            Props Value: {name}
            <ChildComponent name={name}/>
        </div>
    )
}

interface ChildComponentProps{
    name: string
}
function ChildComponent(
    {name}: ChildComponentProps
){
    return(
        <div className="border p-2">
            Child compoment: {name}
        </div>
    )
}