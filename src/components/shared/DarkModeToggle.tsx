import { HiMoon } from 'react-icons/hi'
import { HiSun } from 'react-icons/hi'
import { useDarkMode } from '../../context/DarkModeContext'
import ButtonIcon from './ButtonIcon';

export default function DarkModeToggle() {
  
  const {darkMode,toggleDarkMode} = useDarkMode();
    
  return (
    <ButtonIcon icon={darkMode ? <HiSun size={20} className='text-primary' /> : <HiMoon size={20} className='text-primary' />} onClick={toggleDarkMode} />
  )
}
