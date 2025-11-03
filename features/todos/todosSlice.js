const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

const initialState = {
  data: null,
  isLoaded: false,
  isError: false,
};

// Async action creator which automatically generates action types based on the lifecycle of the async request (pending, fulfilled, rejected)
const fetchTodosAsync = createAsyncThunk("todos/fetchTodos", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await response.json();
  return data;
});

const todosSlice = createSlice({
  name: "todos",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodosAsync.pending, (state) => {
        state.isLoaded = false;
        state.isError = false;
        state.data = null;
      })
      .addCase(fetchTodosAsync.fulfilled, (state, action) => {
        state.isLoaded = true;
        state.isError = false;
        state.data = action.payload;
      })
      .addCase(fetchTodosAsync.rejected, (state) => {
        state.isLoaded = false;
        state.isError = true;
        state.data = null;
      });
  },
});

module.exports = todosSlice.reducer;
module.exports.fetchTodosAsync = fetchTodosAsync;
