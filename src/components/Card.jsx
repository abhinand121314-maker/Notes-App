import { useContext } from "react"
import { NotesContext } from "../NotesContext"

export default function Card({ id }) {

    const { notes, deletenote, editnote } = useContext(NotesContext)

    const note = notes.find((item) => item.id === id)

    if (!note) return null

    return (
        <>
            <div>

                <div className="note-card">

                    <h1 className="text-bold">{note.title}</h1>

                    <p>{note.content}</p>

                    <h3>{note.date}</h3>

                </div>

                <div className="m-4 flex justify-center space-x-4">

                    <button
                        onClick={() => editnote(id)}
                        className="border pr-2 pl-2 rounded-lg"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => deletenote(id)}
                        className="border pr-2 pl-2 rounded-lg"
                    >
                        Delete
                    </button>

                </div>

            </div>
        </>
    )
}