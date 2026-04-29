import {
  List,
  Container,
  TextField,
  IconButton,
  InputAdornment,
  Box,
  Typography,
  CssBaseline,
} from "@mui/material";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;
    const newTodo = { id: crypto.randomUUID(), text: input };
    setTodos([...todos, newTodo]);
    setInput("");
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <>
      {/* CssBaseline provides a consistent CSS reset for MUI components */}
      <CssBaseline />
      <Container maxWidth="xs">
        <Box sx={{ mt: 10, textAlign: "center", p: 2 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            My Todo App
          </Typography>
          <TextField
            fullWidth
            label="New Task"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      color="primary"
                      aria-label="add task"
                      onClick={addTodo}
                    >
                      <AddIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Box sx={{ mt: 3 }}>
            {todos.length === 0 ? (
              <Typography variant="subtitle1" color="text.secondary">
                No tasks yet. Add one to get started!
              </Typography>
            ) : (
              <List>
                {todos.map((todo) => (
                  <ListItem
                    key={todo.id}
                    sx={{
                      background: "#f9f9f9",
                      borderLeft: "4px solid #667eea",
                      borderRadius: 1,
                      mb: 1,
                    }}
                    secondaryAction={
                      <IconButton
                        edge="end"
                        onClick={() => removeTodo(todo.id)}
                        aria-label="delete"
                        sx={{
                          background:
                            "linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)",
                          color: "red",
                          "&:hover": {
                            background:
                              "linear-gradient(135deg, #ff4d4d 0%, #e04840 100%)",
                          },
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    }
                  >
                    <ListItemText primary={todo.text} />
                  </ListItem>
                ))}
              </List>
            )}
          </Box>
        </Box>
      </Container>
    </>
  );
}

export default App;
