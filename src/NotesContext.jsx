import { createContext, useState, useEffect } from "react"
import axios from "axios"

export const NotesContext = createContext()

export function NotesProvider({ children }) {

    const [title, settitle] = useState("")
    const [content, setContent] = useState("")
    const [notes, setnotes] = useState([])
    const [edited_id, setedit_id] = useState(null)

    useEffect(() => {
        axios.get("http://localhost:3000/notes")
            .then((response) => {
                setnotes(response.data)
            })
    }, [])

    async function createnote() {

        if (title === "" || content === "") {
            alert("Title & Content are empty")
            return
        }

        try {
            if (edited_id !== null) {

                let response = await axios.patch(
                    `http://localhost:3000/notes/${edited_id}`,
                    {
                        title: title,
                        content: content
                    }
                )

                setnotes((prevnotes) =>
                    prevnotes.map((note) =>
                        note.id === edited_id ? response.data : note
                    )
                )

                setedit_id(null)

            } else {

                let newnote = {
                    title: title,
                    content: content,
                    date: new Date().toISOString().split("T")[0]
                }

                let response = await axios.post(
                    "http://localhost:3000/notes",
                    newnote
                )

                setnotes((prevnotes) => [...prevnotes, response.data])
            }

            settitle("")
            setContent("")

        } catch (error) {
            console.log("Error in creating note:", error)
        }
    }

    async function deletenote(id) {

        try {
            await axios.delete(`http://localhost:3000/notes/${id}`)

            setnotes((prevnotes) =>
                prevnotes.filter((note) => note.id !== id)
            )

            if (edited_id === id) {
                setedit_id(null)
                settitle("")
                setContent("")
            }

        } catch (error) {
            console.log("Error deleting note:", error)
        }
    }

    function editnote(id) {

        let editingnote = notes.find((note) => note.id == id)

        settitle(editingnote.title)
        setContent(editingnote.content)
        setedit_id(id)
    }

    return (
        <NotesContext.Provider value={{
            title,
            settitle,
            content,
            setContent,
            notes,
            createnote,
            deletenote,
            editnote,
            edited_id
        }}>
            {children}
        </NotesContext.Provider>
    )
}