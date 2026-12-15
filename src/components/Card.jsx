
export default function Card(props) {
    return<>
        <div >
        <div className="note-card">

        <h1 className="text-bold">{props.title}</h1>
        <p >{props.content}</p>
        <h3 >{props.date}</h3>
        
        </div>
       <div className="m-4 flex justify-center space-x-4" >
        <button onClick={()=>props.edit(props.id)} className="border pr-2 pl-2 ro">Edit</button>
        <button onClick={()=>props.del(props.id)} className="border pr-2 pl-2 rounded-lg">Delete</button>
       </div>

        
        </div>
    </>
}