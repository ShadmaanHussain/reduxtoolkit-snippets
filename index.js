const store = require("./app/store");
const cakeActions = require("./features/cake/cakeSlice").cakeActions;
const iceCreamActions = require("./features/icecream/iceCreamSlice").iceCreamActions;
const fetchTodosAsync = require("./features/todos/todosSlice").fetchTodosAsync;

console.log("Initial State: ", store.getState());

const unsubscribe = store.subscribe(() => { console.log("Updated State: ", store.getState()); });

store.dispatch(fetchTodosAsync()).then(() => {
    unsubscribe();
});

// store.dispatch(cakeActions.ordered());
// store.dispatch(cakeActions.ordered());
// store.dispatch(cakeActions.ordered());
// store.dispatch(iceCreamActions.ordered());
// store.dispatch(iceCreamActions.restocked(1));
// store.dispatch(cakeActions.restocked(3)); // when we dispatch an action, we can send the payload inside the action creator

// unsubscribe();
