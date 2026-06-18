export default function PropsPage(){
    const name=0;
    return(
        <div>
            <ParentComponent name={name}/>
        </div>
    );
}

//{props}:{props type}
function ParentComponent(
    {name}:{name:number}
){
    return(
        <div className="border p-2">
            Props Value:{name}
            <ChildComponent name={name}/>
        </div>
        
    )
}
interface ChildComponentProps{
    name:number
}
function ChildComponent(
    {name}:ChildComponentProps
){
    return(
        <div className="boreder p-2">
            Child component:{name}
        </div>
    )
}