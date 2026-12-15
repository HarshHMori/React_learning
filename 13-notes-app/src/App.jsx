import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    
    // console.log(title);
    // console.log(details);

    const copyTask = [...task];
    copyTask.push({title, details})
    
    setTask(copyTask);
    // console.log(copyTask);
    

    setTitle('');
    setDetails('');
  }

  const deleteNote = (idx) => {
    
    const copyTask = [...task]
    
    copyTask.splice(idx, 1)

    setTask(copyTask)
    
  }

  return (
    <div className='min-h-screen bg-black text-white lg:flex'>

      <form onSubmit={(e) => {
        submitHandler(e);
      }} className='flex gap-4 flex-col lg:w-1/2 items-start p-10 '>

        <h1 className='text-4xl font-bold bg-radial from-pink-400 from-40% to-fuchsia-700 bg-clip-text text-transparent'>Add Notes</h1>
      
        {/* First input HEADING */}
        <input 
        className="px-5 py-2 w-full font-medium border-2 rounded outline-none"
        type="text" placeholder='Enter Notes Heading'
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
        }}
        />

        {/* Detailed Input */}
        <textarea
        className="px-5 py-2 w-full h-32 font-medium flex items-start flex-row border-2 rounded outline-none"
        type="text" placeholder='Write Details' 
        value={details}
        onChange={(e) => {
          setDetails(e.target.value)
        }}
        />

        <button className='bg-white active:bg-gray-500 active:scale-95 text-black font-medium w-full px-5 py-2 rounded outline-none'>Add Note</button>
        
        {/* <img className='h-52' src="https://png.pngtree.com/png-vector/20250808/ourmid/pngtree-cute-boy-writing-in-notebook-anime-style-illustration-png-image_16867073.webp" alt="" /> */}
      </form>

      <div className='p-10 lg:w-1/2 lg:border-l-4 lg:h-screen flex flex-col border-zinc-800'>
        <h1 className='text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent'>Recent Notes</h1>

        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 flex-1 min-h-0 overflow-auto'>
          {
            task.map(function(elem, idx){
              return <div key={idx} className="relative flex justify-between flex-col items-start h-52 w-40 rounded-xl text-black px-4 py-8 pt-9 pb-4 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] ">
                <div>
                  <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                  <p className='mt-3 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
                </div>
                <button onClick={() => {
                  deleteNote(idx)
                }} className='w-full cursor-pointer active:scale-95 bg-red-500 text-white py-1 text-xs rounded font-bold'>Delete</button>
              </div>
            })
          }
        </div>

      </div>
    </div>
  )
}

export default App