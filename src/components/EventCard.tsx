import { Card, Heading, HStack, Image, Text } from "@chakra-ui/react";
import stockImg from "../assets/stock-img.jpg";

export interface Events {
  event: {
    id: number;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    category: string;
  };
}

const EventCard = ({ event }: Events) => {
  return (
    <>
      <Card.Root>
        <Image src={stockImg} />
        <Card.Body>
          <HStack justifyContent="space-between">
            <Text>{event.date}</Text>
            <Text>{event.time}</Text>
          </HStack>
          <HStack justifyContent="space-between">
            <Text>{event.location}</Text>
            <Text>{event.category}</Text>
          </HStack>

          <Heading>
            {event.title}{" "}
            <Text fontSize="xl" fontWeight="thin">
              {event.description}
            </Text>
          </Heading>
        </Card.Body>
      </Card.Root>
    </>
  );
};

export default EventCard;
