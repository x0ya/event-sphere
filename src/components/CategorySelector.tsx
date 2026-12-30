import { Button, List, ListItem } from "@chakra-ui/react";
import { eventList } from "../data/eventList";


interface Props {
  onSelectedCategory: (category: string) => void
}

const CategorySelector = ({onSelectedCategory}: Props) => {
  return (
    <>
      <List.Root listStyle="none">
        {eventList.map((Events) => (
          <ListItem key={Events.id}>
            <Button margin={3} variant="ghost" onClick={() => onSelectedCategory(Events.category)}>{Events.category}</Button>
          </ListItem>
        ))}
      </List.Root>
    </>
  );
};

export default CategorySelector;
