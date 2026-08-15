import { useState } from 'react'
import { Pencil, Trash2 } from "lucide-react";

function App() {
  const [title, setTitle] = useState("")
  const [detail, setDetail] = useState("")
  const [task, setTask] = useState([])
  const [editId, setEditId] = useState(null);


  // =========================
  // ADD / UPDATE NOTE
  // =========================

  const submitHandler = (elm) => {
    elm.preventDefault();

    // Empty input check
    if (!title.trim() || !detail.trim()) {
      alert("Please enter title and details");
      return;
    }

    // =========================
    // UPDATE EXISTING NOTE
    // =========================

    if (editId !== null) {
      const updatedTasks = task.map((item) => {
        if (item.id === editId) {
          return {
            ...item,
            title: title,
            detail: detail,
          };
        }

        return item;
      });

      setTask(updatedTasks);
      setEditId(null);
      setTitle("")
      setDetail("")
    }

    // =========================
    // ADD NEW NOTE
    // =========================

    // else {
    //   const newTask = {
    //     id: Date.now(),
    //     title: title,
    //     detail: detail,
    //   };

    //   setTask([...task, newTask]);
    // }

    else {
      const copyTask = [...task]
      copyTask.push({
        id: Date.now(),
        title, detail
      })
      console.log(copyTask)

      setTask(copyTask)

      setTitle("")
      setDetail("")
    }

  }

  // =========================
  // DELETE NOTE
  // =========================

  const deleteHandler = (id) => {
    const filteredTasks = task.filter((item) => item.id !== id);

    setTask(filteredTasks);

    // Agar delete hone wala card edit mode mein tha
    if (editId === id) {
      setEditId(null);
      setTitle("");
      setDetail("");
    }
  };


  // =========================
  // EDIT NOTE
  // =========================

  const editHandler = (id) => {
    const selectedTask = task.find((item) => item.id === id);

    if (!selectedTask) return;

    setTitle(selectedTask.title);
    setDetail(selectedTask.detail);
    setEditId(id);
  };

  // =========================
  // CANCEL EDIT
  // =========================

  const cancelEdit = () => {
    setEditId(null);
    setTitle("");
    setDetail("");
  };


  return (

    <div className='min-h-screen lg:flex text-white'>

      {/* =========================
          MAIN CONTAINER
      ========================= */}




      {/* =========================
            LEFT SIDE - ADD NOTES
        ========================= */}

      <form onSubmit={(elm) => {
        submitHandler(elm)

      }}

        className='w-full lg:w-1/2 flex flex-col items-start gap-4 p-5 sm:p-8 lg:p-10
                    lg:border-r-2
                  lg:border-gray-700'>

        <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-5'>
          {editId !== null ? "Edit Note" : "Add Notes"}
        </h1>


        {/* =========================
              TITLE INPUT
          ========================= */}

        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
          type="text"
          placeholder='Write Title'
          className="
                    px-5
                    w-full
                    py-3
                    font-medium
                    border-2
                    border-gray-500
                    outline-none
                    rounded-lg
                    bg-black/30
                    text-white
                    placeholder:text-gray-400
                    focus:border-yellow-400
                    focus:ring-2
                    focus:ring-yellow-400/20
                    transition"
        />


        {/* =========================
              DETAILS TEXTAREA
          ========================= */}

        <textarea
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value)
          }}

          placeholder='Write Details'
          className='
                    px-5
                    w-full
                    h-40
                    py-3
                    font-medium
                    border-2
                    border-gray-500
                    outline-none
                    rounded-lg
                    bg-black/30
                    text-white
                    placeholder:text-gray-400
                    focus:border-yellow-400
                    focus:ring-2
                    focus:ring-yellow-400/20
                    transition'>
        </textarea>


        {/* =========================
              ADD / UPDATE BUTTON
          ========================= */}

        <button
          type='submit'
          className="
                    w-full
                    py-3
                    rounded-xl
                    font-bold
                    bg-lime-500
                    text-black
                    hover:bg-yellow-300
                    active:scale-95
                    transition-all
                    duration-200
                    shadow-lg
                  "
        >
          {editId !== null ? "Update Note" : "Add Notes"}
        </button>

        {/* =========================
              CANCEL EDIT BUTTON
          ========================= */}

        {editId !== null && (
          <button
            type="button"
            onClick={cancelEdit}
            className="
                w-full
                py-3
                rounded-xl
                font-bold
                bg-gray-700
                text-white
                hover:bg-gray-600
                active:scale-95
                transition
              "
          >
            Cancel Edit
          </button>
        )}

      </form>



      {/* =========================
            RIGHT SIDE - NOTES
        ========================= */}

      <div className='w-full lg:w-1/2 lg:border-l-2 p-5 sm:p-8 lg:p-10 '>

        <h1
          className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-10  '>
          Recent Notes
        </h1>


        {/* =========================
              NOTES GRID
          ========================= */}
        <div
          className='
          grid grid-cols-1 
          sm:grid-cols-1 
          lg:grid-cols-2
          gap-4 
          max-h-[75vh] 
          overflow-y-auto 
          [scrollbar-width:none] 
          [&::-webkit-scrollbar]:hidden '>

          {/* =========================
                EMPTY MESSAGE
            ========================= */}

          {task.length === 0 && (
            <div
              className="
                  col-span-full
                  text-center
                  py-20
                  text-teal-500
                "
            >
              <p className="text-2xl font-bold">
                No notes yet 📝
              </p>

              <p className="mt-2 text-2xl font-bol">
                Add your first note!
              </p>
            </div>
          )}

          {task.map((elm, idx) => {

            return <div key={idx}
              className='
                  relative
                  w-full
                  h-90
                  rounded-2xl
                  lg:px-4
                  lg:py-10
                  sm:px-14
                  sm:py-4
                  px-7
                  py-11
                  mb-5
                  text-black
                  bg-center
                  bg-cover
                  bg-no-repeat
                  break-words
                  shadow-lg
                  hover:scale-[1.02]
                  transition-transform
                  duration-200
                      flex
    flex-col
                  bg-[url("https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png")] 
'
            >



              {/* =========================
                    EDIT / DELETE BUTTONS
                ========================= */}

              <div
                className="
                absolute
                    lg:bottom-2
                    lg:right-5
                    sm:bottom-2
                    sm:right-15
                    bottom-1
                    right-7
                    flex
                    gap-2
                  "
              >

                {/* EDIT */}

                <button
                  type="button"
                  onClick={() => editHandler(elm.id)}
                  title="Edit note"
                  className="
                      p-2
                      rounded-full
                      bg-blue-500
                      text-white
                      hover:bg-blue-600
                      active:scale-90
                      transition
                      shadow
                    "
                >
                  <Pencil size={16} />
                </button>


                {/* DELETE */}

                <button
                  type="button"
                  onClick={() => deleteHandler(elm.id)}
                  title="Delete note"
                  className="
                      p-2
                      rounded-full
                      bg-red-500
                      text-white
                      hover:bg-red-600
                      active:scale-90
                      transition
                      shadow
                    "
                >
                  <Trash2 size={16} />
                </button>

              </div>

              {/* =========================
                    CARD TITLE
                ========================= */}
              <div className="shrink-0">

                <span className='
                  text-sm 
                  font-bold 
                  uppercase 
                  tracking-wide'>
                  Title :
                </span>

                <h3 className='break-words leading-tightfont-medium'>
                  {elm.title}
                </h3>
              </div>


              {/* =========================
                    CARD DETAILS
                ========================= */}
              <div className="mt-2 flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                <span className="text-sm font-bold uppercase">
                  Details :
                </span>

                <p className="mt-1 text-gray-700 font-medium leading-relaxed break-words">
                  {elm.detail}
                </p>

              </div>


            </div>


          })}


        </div>

      </div>

    </div>

  )
}

export default App



