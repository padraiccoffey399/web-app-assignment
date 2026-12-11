import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import { useContext } from 'react';
import { SavedPlacesContext } from '../contexts/savedPlacesContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { savePlace, removeSavedPlace } from '../api/tasky-api';



const PlaceCard = (props) => {

    const { savedPlaceIds, addSavedPlace, removeSavedPlace } =
  useContext(SavedPlacesContext);

const isSaved = savedPlaceIds.includes(props.id);

    const priorityColors = { // DIFFERENT PRIORITY COLOURS
    low: "#28a745", 
    medium: "#fd7e14", 
    high: "#dc3545"    
  };

    const priorityKey = props.priority ? props.priority.toLowerCase() : "low"; // gets the priority of that card, if not just set to low
    const backgroundColor = priorityColors[priorityKey] || "#28a745"; //gets the color of above priority if not, just green

    const queryClient = useQueryClient();

    const saveMutation = useMutation({
    mutationFn: savePlace,
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['savedPlaces'] });
    }
    });

    const removeMutation = useMutation({
    mutationFn: removeSavedPlace,
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['savedPlaces'] });
    }
});

    return (
        <Grid
        key={props.id}
        size={{ xs: 12,sm:6, md: 4 }}
        >
        <Card
            sx={{
            backgroundColor: props.visited ? 'lightgrey' : 'lightblue',
            padding: '20px'
            }}
        >
            <CardHeader
            title={props.name}
            sx={{
                backgroundColor: backgroundColor,
                borderRadius: '3px',
                padding: '20px',
                textAlign: 'center',
                boxShadow: 4
            }}
            />
            <CardContent>
            <Box
                sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'baseline',
                mb: 2,
                padding: '20px'
                }}
            >
                <Typography
                component="p"
                variant="subtitle2"
                color="text.primary"
                >
                Planned visit: {props.plannedVisitDate ? new Date(props.plannedVisitDate).toLocaleDateString() : 'Not set'}
                </Typography>
            </Box>

            <Typography
                component="p"
                variant="subtitle1"
                align="center"
                sx={{ fontStyle: 'italic' }}
            >
                {props.description}
            </Typography>
            </CardContent>

            <CardActions
            sx={{
                justifyContent: 'space-between',
                padding: '20px'
            }}
            >
            <Button
                variant="contained"
                size="small"
                color="success"
                onClick={props.toggleVisited}
            >
                {props.visited ? 'Mark not visited' : 'Mark visited'}
                <CheckIcon/>
            </Button>

            <Button
                variant="contained"
                size="small"
                color="error"
                onClick={props.deletePlace}
            >
                Delete
                <DeleteIcon />
            </Button>
            <Button onClick={props.editPlace}>
                Edit
                </Button>
            <Button
            variant="contained"
            color="secondary"
            onClick={() => isSaved
                ? removeMutation.mutate(props.id)
                : saveMutation.mutate(props.id)}
            >
            {isSaved ? 'Remove saved' : 'Save place'}
            </Button>
            </CardActions>
            
        </Card>
        </Grid>


    )
    
}

export default PlaceCard;