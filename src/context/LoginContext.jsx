import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

const LoginContext = createContext();

export default function Login({ children }) {
  const {login} = useAuthStore(); 
  const navigate = useNavigate();
  const [values, setValues] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const setField = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = async () => {
    if (!values.email || !values.password) {
      setError("모든 칸을 채워주세요.");
      alert(error);
      return;
    }

    const loginData = JSON.parse(localStorage.getItem(`${values.email}`));
    setError("");
    
    if(!loginData){
      alert("가입된 정보가 없습니다");
			setValues({
				email:"",
				password:"",
			})
    }

    if((loginData.email)===values.email && loginData.password === values.password){
      console.log("login success:", values);
      login(values.email);
      navigate("/");
    }
    else{
      alert("아이디 또는 비밀번호가 올바르지 않습니다.");
    }
    
  };

  return (
		<div className="w-full h-full flex justify-center relative top-35">
			<div className="flex justify-center rounded-[10px] items-center flex-col w-150 h-100 bg-black
			shadow-[0_0_40px_rgba(255,0,0,0.15)]
			border border-red-500/40">
				<LoginContext.Provider value={{ values, setField, submit, error }}>
					{children}
				</LoginContext.Provider>
			</div>
		</div>
		
    
  );
}

const LoginTitle = ({ children }) => <h2 className="text-3xl font-bold text-center text-white mb-8">{children}</h2>;

const LoginForm = ({ children }) => {
  const { submit } = useContext(LoginContext);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
			className="flex justify-center items-center flex-col w-4/5"
    >
      {children}
    </form>
  );
};

const LoginInput = ({ name, type = "text", placeholder }) => {
  const { values, setField } = useContext(LoginContext);
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={values[name]}
      onChange={(e) => setField(name, e.target.value)}
			className="w-full h-10 px-4
			mb-4
			rounded-lg
			bg-neutral-800
			text-white
			placeholder-gray-400
			outline-none
			focus:ring-2
			focus:ring-red-500"
			
    />
  );
};

const Submit = ({name, type, onClick}) => {
	return(
		<button className="rounded-lg text-[1em] w-20 h-10 font-semibold text-white bg-red-500 cursor-pointer hover:bg-red-700" type={type} onClick={onClick}>{name}</button>
	)
	
};


Login.Title = LoginTitle;
Login.Form = LoginForm;
Login.Input = LoginInput;
Login.Submit = Submit;


