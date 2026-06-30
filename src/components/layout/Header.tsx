import DarkModeToggle from "../shared/DarkModeToggle";

export default function Header() {
  return (
    <div className='flex justify-between items-center px-4 py-2'>
       <div>
        <h1 className='text-lg font-bold'>PG Manager</h1>
       </div>
        <div className='flex items-center gap-2 bg-primary/10 rounded-full p-2'>
            <DarkModeToggle />
        </div>
    </div>
  )
}
