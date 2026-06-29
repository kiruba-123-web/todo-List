

import todoicon from'./assets/to-do.png';
function Header(){
    return(
        <>
        <div className='flex bg-violet-300 h-20 w-full p-2'>
    <h2 className='font-bold mr-2 text-violet-800 text-3xl '>ToDo List </h2>
    <img src={todoicon} className='w-6 h-6 full rounded '/>
   </div> 
    </>

    )
}

export default Header