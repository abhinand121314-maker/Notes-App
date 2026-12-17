import { useContext } from "react"
import Card from "./components/Card"
import { NotesContext } from "./NotesContext"

export default function Note() {

    const {
        title,
        settitle,
        content,
        setContent,
        notes,
        createnote,
        edited_id
    } = useContext(NotesContext)

    return <>
        <h2 className="text-center font-bold text-4xl">Notes</h2>
        <hr />

        <div className="flex flex-col items-center justify-center">

            <div className="m-4 text-center">

                <input
                    type="text"
                    placeholder="Enter title"
                    value={title}
                    onChange={(e) => settitle(e.target.value)}
                    className="border"
                />

                <br />

                <textarea
                    placeholder="Enter content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="4"
                    className="border"
                />

                <button onClick={createnote} className="border">
                    {edited_id !== null ? "Save Changes" : "Create"}
                </button>

            </div>

            <section>
                {notes.map((note) => (
                    <Card key={note.id} id={note.id} />
                ))}
            </section>

        </div>
    </>
}