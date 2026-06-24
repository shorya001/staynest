

export default function ButtonIcon({icon,onClick}:{icon:React.ReactNode,onClick:()=>void}) {
  return (
    
    <button className='text-sm font-medium cursor-pointer hover:text-primary hover:scale-110 transition-all duration-150 ' onClick={onClick}>
        {icon}
    </button>
  )
}
