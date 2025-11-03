# Redux Toolkit Demo

A demo project showcasing Redux Toolkit features including slice creation, async thunks, and middleware integration.

## Features

- Multiple slices demonstrating state management:
  - Cake shop inventory management
  - Ice cream shop inventory management 
  - Todos fetching with async operations

## Project Structure

```
├── app/
│   └── store.js          # Redux store configuration
├── features/
│   ├── cake/            
│   │   └── cakeSlice.js  # Cake shop state management
│   ├── icecream/
│   │   └── iceCreamSlice.js # Ice cream shop state management
│   └── todos/
│       └── todosSlice.js # Async todos management
└── index.js             # Main application entry point
```

## Key Concepts Demonstrated

1. **Redux Slices**: Using `createSlice` to define reducers and actions
2. **Async Operations**: Using `createAsyncThunk` for API calls
3. **Extra Reducers**: Responding to other slice actions (see ice cream slice)
4. **Redux Middleware**: Logger middleware configuration (commented)
5. **State Updates**: Immutable updates simplified with Redux Toolkit

## Getting Started

1. Install dependencies:
```sh
npm install
```

2. Run the demo:
```sh
node index.js
```

## API Integration

The project demonstrates API integration using the JSONPlaceholder API to fetch todos:
- Endpoint: https://jsonplaceholder.typicode.com/todos
- Includes loading states and error handling

## State Structure

```javascript
{
  cake: {
    numOfCakes: number
  },
  iceCream: {
    numOfIceCream: number
  },
  todos: {
    data: array | null,
    isLoaded: boolean,
    isError: boolean
  }
}
```