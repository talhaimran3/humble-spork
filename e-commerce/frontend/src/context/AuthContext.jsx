//e-commerce/frontend/src/context/AuthContext.jsx
import { useReducer, createContext ,useContext} from "react";

const AuthContext = createContext();

export const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
      };
    case "LOGOUT":
      return {
        ...state,
        user: null,
        token: null,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
  });

  return (
    <div>
      <AuthContext.Provider value={[state, dispatch]}>
        {children}
      </AuthContext.Provider>
    </div>
  );
};
export const useAuth = () => useContext(AuthContext);
