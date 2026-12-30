import { Grid, GridItem } from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import CategorySelector from "./components/CategorySelector";
import EventsGrid from "./components/EventsGrid";
import { useState } from "react";
import { eventList } from "./data/eventList";

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const visibleEvents = eventList.filter(
    (event) => !selectedCategory || event.category === selectedCategory,
  );

  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "aside main"`,
      }}
      templateColumns={{
        base: `1fr`,
        lg: `200px 1fr`,
      }}
    >
      <GridItem area="nav">
        <NavBar></NavBar>
      </GridItem>
      <GridItem area="aside" hideBelow="lg" paddingX={5}>
        <CategorySelector
          onSelectedCategory={(category) => setSelectedCategory(category)}
        ></CategorySelector>
      </GridItem>
      <GridItem area="main">
        <EventsGrid event={visibleEvents}></EventsGrid>
      </GridItem>
    </Grid>
  );
};

export default App;
