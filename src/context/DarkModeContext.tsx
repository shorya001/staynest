import { createContext, useContext, useEffect, useState } from "react";

type DarkModeContextType = {
    darkMode:boolean;
    toggleDarkMode:()=>void;
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);


function DarkModeContextProvider({children}:{children:React.ReactNode}) {
 
    const [darkMode, setDarkMode] = useState(false);
    
    useEffect(()=>{
       if(darkMode){
         document.documentElement.classList.add('dark');
         document.documentElement.classList.remove('light');
       }else{
         document.documentElement.classList.add('light');
         document.documentElement.classList.remove('dark');
       }
    },[darkMode])

    function toggleDarkMode(){
       setDarkMode(isDarkMode => !isDarkMode);
    }
    
    return (
         <DarkModeContext.Provider value ={{darkMode,toggleDarkMode:toggleDarkMode}}>
            {children}
         </DarkModeContext.Provider>
    )

}

function useDarkMode(){
    const context = useContext(DarkModeContext);
    if(context === undefined){
         throw new Error('useDarkMode must be used within a DarkModeContext');
    }
    return context;
}

export {DarkModeContextProvider, useDarkMode}