import React, { useReducer } from "react";

const initialState = { value1: "", value2: "", result: "" };

function reducer(state, action) {
  switch (action.type) {
    case "SET_VALUE1":
      return { ...state, value1: action.value };
    case "SET_VALUE2":
      return { ...state, value2: action.value };
    case "ADD":
      return { ...state, result: Number(state.value1) + Number(state.value2) };
    case "SUBTRACT":
      return { ...state, result: Number(state.value1) - Number(state.value2) };
    case "MULTIPLY":
      return { ...state, result: Number(state.value1) * Number(state.value2) };
    case "DIVIDE":
      return {
        ...state,
        result: Number(state.value2) === 0
          ? "Cannot divide by zero"
          : Number(state.value1) / Number(state.value2)
      };
    case "CLEAR":
      return initialState;
    default:
      return state;
  }
}

export default function Question2() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h2>Question 2 - Calculator using useReducer</h2>

      <input
        type="number"
        placeholder="Value 1"
        value={state.value1}
        onChange={(e) => dispatch({ type: "SET_VALUE1", value: e.target.value })}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Value 2"
        value={state.value2}
        onChange={(e) => dispatch({ type: "SET_VALUE2", value: e.target.value })}
      />
      <br /><br />

      <button onClick={() => dispatch({ type: "ADD" })}>Add</button>{" "}
      <button onClick={() => dispatch({ type: "SUBTRACT" })}>Sub</button>{" "}
      <button onClick={() => dispatch({ type: "MULTIPLY" })}>Multi</button>{" "}
      <button onClick={() => dispatch({ type: "DIVIDE" })}>Division</button>{" "}
      <button onClick={() => dispatch({ type: "CLEAR" })}>Clear</button>

      <h3>Result: {state.result}</h3>
    </div>
  );
}
