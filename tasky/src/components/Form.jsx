import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem'; 

const AddPlaceForm = (props) => {

  return (
        <Box
            component="form"
            onSubmit={props.submit}
            sx={{ '& .MuiOutlinedInput-root': { m: 1, width: '30ch' } }}
        >
            <div>
                <TextField
                    required
                    name="name"
                    label="Place name"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={props.change}
                    value={props.formState.name}
                />
            </div>
            <div>
                <TextField
                    required
                    name="plannedVisitDate"
                    label="Planned visit date"
                    slotProps={{ inputLabel: { shrink: true } }}
                    type="date"
                    onChange={props.change}
                    value={props.formState.plannedVisitDate}
                />
            </div>
            <div>
                <TextField
                    select
                    name="priority"
                    label="Interest level"
                    defaultValue="Low"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={props.change}
                    value={props.formState.priority}
                >
                    <MenuItem value="Low">Low</MenuItem>
                    <MenuItem value="Medium">Medium</MenuItem>
                    <MenuItem value="High">High</MenuItem>
                </TextField>
            </div>
            <div>
                <TextField
                    name="description"
                    label="Notes"
                    slotProps={{ inputLabel: { shrink: true } }}
                    multiline
                    rows={4}
                    onChange={props.change}
                    value={props.formState.description}
                />
            </div>
            <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{ m: 1, p: 1, width: '95%' }}
            >
                Add place
            </Button>
            {props.isEditing && (
              <Button type="button" onClick={props.cancelEdit}>
                Cancel
              </Button>
            )}
        </Box>
  )
};

export default AddPlaceForm;
