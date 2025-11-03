const { cakeActions } = require("../cake/cakeSlice");

const createSlice = require("@reduxjs/toolkit").createSlice;

const initialState = {
  numOfIceCream: 10,
};

const iceCreamSlice = createSlice({
  name: "IceCream",
  initialState,
  reducers: {
    // We can directly mutate the state here
    ordered: (state) => {
      state.numOfIceCream--;
    },
    restocked: (state, action) => {
      state.numOfIceCream += action.payload;
    },
  },
  // We can react to other action types here instead of just the ones defined above
  extraReducers: (builder) => {
    builder.addCase(cakeActions.ordered, state => {
      state.numOfIceCream--;
    })
  }
});

module.exports = iceCreamSlice.reducer;
module.exports.iceCreamActions = iceCreamSlice.actions;