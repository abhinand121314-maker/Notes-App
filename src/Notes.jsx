import { useState, useEffect } from "react"
import Card from "./components/Card"
import axios from "axios";

export default function Note(){

    let [title,settitle]=useState("")
    let [content,setContent]=useState("")

    let [notes, setnotes] = useState([])

    let [edited_id,setedit_id]=useState(null)

    useEffect(() => {
        axios
            .get(`http://localhost:3000/notes`)
            .then((response)=>{
                setnotes(response.data)
            })
    }, [])

   async function createnote(){
        if (title==""||content=="") {
            alert("Title & Content are empty ")
            return
        }
    try{
        if (edited_id !==null) {
            let response = await axios.patch(
                `http://localhost:3000/notes/${edited_id}`,
                {
                    title:title,
                    content:content
                }
            );
            setnotes((prevnotes)=>
                prevnotes.map((note)=>
                     note.id === edited_id ? response.data : note
            )
        );
        setedit_id(null)
        }else{

            let newnote= {
                title: title,
                content: content,
                date:new Date().toISOString().split("T")[0],
                }
                let response = await axios.post(
                    "http://localhost:3000/notes",newnote
                )
                setnotes((prevnotes) => [...prevnotes, response.data]);
            }
            settitle("");
            setContent(""); 
        }
        catch(error){
                console.log("Error in creating note:", error)
            }
    }

    async  function deletenote(id) {
        try{
        await axios.delete(`http://localhost:3000/notes/${id}`)
        setnotes((prevnotes)=>prevnotes.filter((note)=>note.id!==id))

        if(edited_id===id){
            setedit_id(null)
            settitle("")
            setContent("")
        }
        }catch(error){
            console.log("Error deleting note:", error)
        }
    }

    function editnote(id) {
        let editingnote=notes.find((note)=>note.id==id)

        settitle(editingnote.title)
        setContent(editingnote.content)
        setedit_id(id)
    }

return <> 
    <h2 className="text-center font-bold text-4xl">Notes</h2>
    <hr/>
    <div className="flex flex-col items-center justify-center">
    <div className="m-4 text-center">
        <input type="text" placeholder="Enter title" value={title} onChange={(e)=>settitle(e.target.value)}className="border"/> <br />

        <textarea placeholder="Enter content" value={content} onChange={(e)=>setContent(e.target.value)}
         rows="4" className="border"> </textarea>
        
        <button onClick={createnote} className="border">{edited_id!==null ? "Save Changes":"Create"}</button>
    </div>
    <section>
    {notes.map((note)=>(
        <Card  key={note.id} id={note.id} title={note.title} content={note.content}date={note.date}
         del={deletenote}edit={editnote} />
    ))}
    </section>
    </div>
</>
}