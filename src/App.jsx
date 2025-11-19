import { useState } from 'react'
import {X} from 'lucide-react'

const App = () => {


  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');



  const [task, setTask] = useState(()=>{
    return JSON.parse(localStorage.getItem('task'))
   || [] })

  function FormHandler(e)
  {
    e.preventDefault()
    setTitle('')
    setDetails('')

    const copyTask = [...task]
    copyTask.push({title,details})
    setTask(copyTask)

    localStorage.setItem('task',JSON.stringify(copyTask))

  }

  function deleteNote(idx)
  {
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)

    localStorage.setItem('task',JSON.stringify(copyTask))
  }

  return (
    <div className='lg:min-h-screen lg:w-full bg-black lg:flex '>
      <form className='min-h-full lg:w-2/5 text-white px-7 py-4 lg:flex flex flex-col justify-start lg:gap-3.5 gap-2.5 border-r-4' onSubmit={(e)=>{FormHandler(e)}}>
          <h1 className=' text-3xl font-bold'>Add Notes</h1>
          <input type="text" value={title} onChange={(e)=>{
            setTitle(e.target.value)
          }} placeholder='Enter Your title' className='outline-none border-2 px-2 py-1.5 w-full font-medium' />
          <textarea placeholder='Enter Your details' value={details} onChange={(e)=>{
            setDetails(e.target.value)
          }} className='outline-none border-2 px-2 py-1.5 w-full h-40 font-medium'></textarea>
          <button className='px-8 py-2 w-fit bg-red-500 rounded-xl active:bg-red-700 active:scale-95'>Add Note</button>
      </form>

      <div className='min-h-full w-3/5  px-9 py-4'>
          <div>
            <h1 className='text-3xl font-bold text-white border-b-2 w-fit'>Recent Notes</h1>
          </div>         
          <div className='py-5 flex gap-3 lg:flex-wrap '>
              {task.map(function (elem,idx){
                return (
                <div key={idx} className='relative bg-cover bg-center  lg:h-68 lg:w-50  rounded-2xl px-4 py-12.5 bg-[url("https://cdn.pixabay.com/photo/2013/07/13/11/55/notes-158958_1280.png")]'>
                  <button className='absolute top-10 left-42 rounded-full border-2' onClick={()=>{deleteNote(idx)}}><X /></button>
                    <h1 className='text-black font-bold text-3xl leading-[1.1] overflow-hidden'>{elem.title}</h1>
                    <h3 className='mt-3.5 text-gray-800 font-medium text-m'>{elem.details}</h3>
                </div>
                )
              })}
          </div>
      </div>
    </div>
  )
}

export default App