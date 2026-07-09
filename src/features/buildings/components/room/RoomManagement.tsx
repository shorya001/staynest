import type { FloorUi } from "../../types/floor.ui.types"

interface RoomManagementProps{
   selectedFloor:FloorUi
}

function RoomManagement({selectedFloor}:RoomManagementProps) {
  
  return (
    <>
    {
       selectedFloor!=null ? "hello hemo": "demo check"
    }
    <div>RoomManagement</div>
    </>
  )
}

export default RoomManagement