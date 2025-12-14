// import React from 'react';
// import Select from "@mui/material/Select";
// import MenuItem from "@mui/material/MenuItem";
// import FormControl from "@mui/material/FormControl";

// const TodoStatus = ({ className, status = "", statusdataHandler }) => {
//   const isEditable = typeof statusdataHandler === "function";

//   return (
//     <FormControl fullWidth className={className}>
//       <Select
//         value={status || ""}
//         onChange={isEditable ? (e) => statusdataHandler(e.target.value) : undefined}
//         disabled={!isEditable}
//       >
//         <MenuItem value="">Select Status</MenuItem>
//         <MenuItem value="pending">Pending</MenuItem>
//         <MenuItem value="in-progress">In-Progress</MenuItem>
//         <MenuItem value="completed">Completed</MenuItem>
//       </Select>
//     </FormControl>
//   );
// };
import React from 'react'
 import Select from "@mui/material/Select";
  import MenuItem from "@mui/material/MenuItem"; 
  import FormControl from "@mui/material/FormControl"; 
  import InputLabel from "@mui/material/InputLabel";
import { useState } from 'react';
    const TodoStatus = ({ className, status="", statusdataHandler }) => {
  const [selectedStatus, setSelectedStatus] = useState(status)
  const stateChange = (e)=>{
statusdataHandler(e.target.value);
setSelectedStatus(e.target.value);

  }
        return ( 
        <div className="todo-status">
           <FormControl fullWidth className={className}> 
            <Select 
            className="status-select"
            value={selectedStatus} 
            onChange={stateChange}> 
              <MenuItem value="pending">Pending</MenuItem> 
              <MenuItem value="in-progress">In-Progress</MenuItem> 
              <MenuItem value="completed">Completed</MenuItem> 
              </Select> 
              </FormControl> 
              </div>
               ); 
              };
export default TodoStatus;
