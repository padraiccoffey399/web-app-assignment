import PlaceCard from '../components/Task';
import AddPlaceForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getPlaces, addPlace, deletePlace, updatePlace } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';

function PlacesPage() {

  const [placeState, setPlaceState] = useState({ places: [] });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    getPlaces().then(places => {
      setPlaceState({ places });
    });
  }, []);

  const [formState, setFormState] = useState({
    name: "",
    description: "",
    plannedVisitDate: "",
    priority: "Low"
  });

  const toggleVisitedHandler = (placeIndex) => {
    const places = [...placeState.places];
    places[placeIndex].visited = !places[placeIndex].visited;
    updatePlace(places[placeIndex]);
    setPlaceState({ places });
  }

  const deleteHandler = (placeIndex) => {
    const places = [...placeState.places];
    const id = places[placeIndex]._id;
    places.splice(placeIndex, 1);
    deletePlace(id);
    setPlaceState({ places });
  }

  const formChangeHandler = (event) => {
    setFormState({ ...formState, [event.target.name]: event.target.value });
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    setFormError("");
    try {
      const newPlace = await addPlace(formState);
      if (!newPlace?._id) {
        throw new Error('The server did not confirm that the place was saved.');
      }
      setPlaceState((current) => ({ places: [...current.places, newPlace] }));
    } catch (error) {
      setFormError(error.message || 'Unable to add place. Check that the API server is running and you are signed in.');
    }
  }

  return (
    <>
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {placeState.places.map((place, index) => (
            <PlaceCard
              name={place.name}
              description={place.description}
              plannedVisitDate={place.plannedVisitDate}
              visited={place.visited}
              priority={place.priority}
              key={place._id}
              toggleVisited={() => toggleVisitedHandler(index)}
              deletePlace={() => deleteHandler(index)}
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
          {formError && <Alert severity="error" sx={{ mb: 2 }}>{formError}</Alert>}
          <AddPlaceForm
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>
    </>
  );
}

export default PlacesPage;
