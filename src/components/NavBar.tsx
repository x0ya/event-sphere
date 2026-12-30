import { Box, Button, Group, Input } from "@chakra-ui/react"
import { BsSearch } from "react-icons/bs"

const NavBar = () => {
  return (
    <>
    <Box padding="10px">
        <Group attached w="full"> 
            <Input variant="subtle" borderRadius="20px"></Input>
            <Button type="submit" bg="bg.emphasized">{<BsSearch></BsSearch>}</Button>
        </Group>
    </Box>
    </>
  )
}

export default NavBar