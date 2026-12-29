import { FaPlus } from "react-icons/fa";
import Note from "./Note";
import { v4 as uuidv4 } from 'uuid';

function CanvasCard({title, isSubtitle = false, notes = [], onNotesChange}) {
  
  
  const handleUpdateNote = (id, content, color) => {
    onNotesChange(
      notes.map(note => 
        note.id === id ? {...note, content, color} : note
      )
    )
  }

  const handleAddNote = () => {
    onNotesChange(
      [...notes,
        { id: uuidv4().substring(0, 2) , content:''} 
      ]
    )
  }

  const handleDeleteNote = (id) => {
    onNotesChange(
      notes.filter(note => note.id !== id)
    )
  }

  return (
    <div className="row-span-1 bg-white min-h-48 border border-collapse border-gray-300">
      <div className={(!isSubtitle?`bg-gray-100 border-b border-b-gray-300`:``)+' flex items-start justify-between px-3 py-2'}>
        <h3 className={!isSubtitle?`font-bold`:``}>{title}</h3>
        <button 
          className="bg-blue-400  text-white p-1.5 text-xs rounded-md"
          onClick={handleAddNote}
        >
          <FaPlus />
        </button>
      </div>
      <div className="space-y-3 min-h-32 p-3">
        { notes.map((note) => 
          <Note key={note.id} id={note.id}  content={note.content} initColor={note.color} 
                onDelete={handleDeleteNote} 
                onUpdateNote= {handleUpdateNote} 
                /> 
              )
        }        
      </div>
      
    </div>
  );
}

export default CanvasCard;