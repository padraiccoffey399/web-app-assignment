import { useQuery } from '@tanstack/react-query';
import { getSavedPlaces } from '../api/tasky-api';
import PlaceCard from '../components/Task';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

const SavedPlacesPage = () => {
  const { data: places = [], isPending, isError, error } =
    useQuery({
      queryKey: ['savedPlaces'],
      queryFn: getSavedPlaces
    });

  if (isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return <Alert severity="error">{error.message}</Alert>;
  }

  return (
    <Container>
      <Grid container spacing={5}>
        {places.map((place) => (
          <PlaceCard
            key={place._id}
            id={place._id}
            name={place.name}
            description={place.description}
            plannedVisitDate={place.plannedVisitDate}
            visited={place.visited}
            priority={place.priority}
          />
        ))}
      </Grid>
    </Container>
  );
};

export default SavedPlacesPage;