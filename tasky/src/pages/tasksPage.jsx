import PlaceCard from '../components/Task';
import AddPlaceForm from '../components/Form';
import { useState } from 'react';
import { getPlaces, addPlace, deletePlace, updatePlace } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

function PlacesPage() {
  const queryClient = useQueryClient();
  const [visitedFilter, setVisitedFilter] = useState('');
  const [editingPlaceId, setEditingPlaceId] = useState(null);

  const { data: places = [], error, isPending, isError } = useQuery({
    queryKey: ['places', visitedFilter],
    queryFn: () => getPlaces(visitedFilter)
  });

  const [formState, setFormState] = useState({
    name: "",
    description: "",
    plannedVisitDate: "",
    priority: "Low"
  });

  const formChangeHandler = (event) => {
    setFormState({ ...formState, [event.target.name]: event.target.value });
  }

  const formSubmitHandler = (event) => {
  event.preventDefault();
  if (editingPlaceId) {
    updatePlaceMutation.mutate({
      _id: editingPlaceId,
      ...formState
    });
  } else {
  addPlaceMutation.mutate(formState);
  }
};

  const addPlaceMutation = useMutation({
  mutationFn: addPlace,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['places'] });
  }
});

const updatePlaceMutation = useMutation({
  mutationFn: updatePlace,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['places'] });
  }
});

const deletePlaceMutation = useMutation({
  mutationFn: deletePlace,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['places'] });
  }
});

const mutationError =
  addPlaceMutation.error ||
  updatePlaceMutation.error ||
  deletePlaceMutation.error;

const toggleVisitedHandler = (place) => {
  updatePlaceMutation.mutate({
    ...place,
    visited: !place.visited
  });
};

const editHandler = (place) => {
  setEditingPlaceId(place._id);
  setFormState({
    name: place.name,
    description: place.description || "",
    plannedVisitDate: place.plannedVisitDate ?
      new Date(place.plannedVisitDate).toISOString().slice(0, 10) : "",
    priority: place.priority
  });
};

const cancelEditHandler = () => {
  setEditingPlaceId(null);
  setFormState({
    name: "",
    description: "",
    plannedVisitDate: "",
    priority: "Low"
  });
};

const deleteHandler = (placeId) => {
  deletePlaceMutation.mutate(placeId);
};

  if (isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        {error.message}
      </Alert>
    );
  }

  return (
    <>
      <Container maxWidth="md" component="main">
        <TextField
          select
          label="Show places"
          value={visitedFilter}
          onChange={(event) => setVisitedFilter(event.target.value)}
          sx={{ mb: 3, minWidth: 200 }}
        >
          <MenuItem value="">All places</MenuItem>
          <MenuItem value="false">Not visited</MenuItem>
          <MenuItem value="true">Visited</MenuItem>
        </TextField>
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {places.map((place) => (
            <PlaceCard
              id={place._id}
              name={place.name}
              description={place.description}
              plannedVisitDate={place.plannedVisitDate}
              visited={place.visited}
              priority={place.priority}
              key={place._id}
              toggleVisited={() => toggleVisitedHandler(place)}
              deletePlace={() => deleteHandler(place._id)}
              editPlace={() => editHandler(place)}
            />
          ))}
        </Grid>
      </Container>
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          {mutationError && (
            <Alert severity="error" sx={{ mb: 2, width: '30ch' }}>
              {mutationError.message}
            </Alert>
          )}
          <AddPlaceForm
            formState={formState}
            submit={formSubmitHandler}
            change={formChangeHandler}
            cancelEdit={cancelEditHandler}
            isEditing={editingPlaceId !== null}
          />
        </Grid>
      </Container>
    </>
  );
}

export default PlacesPage;
