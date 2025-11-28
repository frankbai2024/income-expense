//REDUCER决定了有多少个CASE
export default (state, action) => {
  switch (action.type) {
    case "DELETE-TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter(
          //不显示要删除的记录ID
          (transaction) => transaction.id !== action.payload
        ),
      };
    case "ADD_TRANSACTION":
      return {
        ...state,
        //             新的记录，        原有的数组
        transactions: [action.payload, ...state.transactions],
      };
    default:
      return state;
  }
};