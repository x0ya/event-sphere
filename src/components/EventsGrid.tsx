import { SimpleGrid } from "@chakra-ui/react";
import EventCard from "./EventCard";

export interface Events {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
}

interface Props {
  event: Events[];
}

const EventsGrid = ({event}: Props) => {
  return (
    <>
      <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 4 }} padding={10} gap={6}>
        {event.map((Events) => (
          <EventCard key={Events.id} event={Events} />
        ))}
      </SimpleGrid>
    </>
  );
};

export default EventsGrid;
