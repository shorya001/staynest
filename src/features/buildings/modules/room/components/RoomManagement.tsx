import type { FloorUi } from "../../floor/types/floor.types"

interface RoomManagementProps{
   selectedFloor:FloorUi
}

function RoomManagement({selectedFloor}:RoomManagementProps) {
  return (
    <div>RoomManagement</div>
  )
}

export default RoomManagement