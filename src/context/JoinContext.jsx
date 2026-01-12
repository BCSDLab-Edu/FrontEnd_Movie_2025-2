import { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const JoinContext = createContext();
export default function Join({children}){
	const navigate = useNavigate();
  const [values, setValues] = useState({
		nickname:"",
		email:"",
		password:"",
		passwordConfirm:"",
		genre:"",
	});

	const [submitError, setSubmitError] = useState("");
	const [errors, setErrors] = useState({
		passwordConfirm:"",
	});

	useEffect(() => {
		if (!values.passwordConfirm) {
			setErrors((prev) => ({
				...prev,
				passwordConfirm: "",
			}));
			return;
		}

  if (values.password !== values.passwordConfirm) {
    setErrors((prev) => ({
      ...prev,
      passwordConfirm: "비밀번호가 일치하지 않습니다.",
    }));
  } 
	else {
    setErrors((prev) => ({
      ...prev,
      passwordConfirm: "",
    }));
  }
}, [values.password, values.passwordConfirm]);


	const setField = (name, value) => {
		setValues((prev) => ({
			...prev,
			[name]:value,
		}));
	};

	const submit = async () => {
		if(!values.genre || !values.email || !values.password || !values.nickname){
			setSubmitError("모든 칸을 채워주세요.");
			alert(submitError);
			return;
		}
		else if(values.password !== values.passwordConfirm){
			alert(errors.passwordConfirm);
		}
		else{
			setSubmitError("");
			console.log("join success:", values);
			localStorage.setItem(`${values.email}`, JSON.stringify(values));
			alert("회원가입 완료");
			navigate("/login");
		}
	};

	return (
		<div className="w-full h-full flex justify-center">
			<div className="w-125 h-150 flex border border-red-500/40 rounded-lg justify-center relative top-35 items-center flex-col">
				<JoinContext.Provider value={{ values, setField, submit, submitError, errors}}>
					{children}
				</JoinContext.Provider>
			</div>
		</div>
		
	)

}

const JoinTitle = ()=>{
	return(
		<h2 className="text-3xl font-bold text-center text-white mb-8 mt-8">회원가입</h2>
	)
}

const JoinForm = ({children})=>{
	const {submit} = useContext(JoinContext);
	return(
		<form onSubmit={(e)=>{
			e.preventDefault();
			submit();
		}}className="flex justify-center items-center flex-col w-4/5">
			{children}
		</form>
	)
}

const JoinInput = ({name, type, placeholder})=>{
	const {values, setField} = useContext(JoinContext);

	return(
		<input
			className="w-full h-10 px-4
			mb-4
			rounded-lg
			bg-neutral-800
			text-white
			placeholder-gray-400
			outline-none
			focus:ring-2
			focus:ring-red-500"
			name={name}
			type={type}
			placeholder={placeholder}
			value={values[name]}
			onChange={(e)=> setField(name, e.target.value)}
		/>
	)
}

const PasswordConfirm = ()=>{
	const {values, setField} = useContext(JoinContext);
	return(
		<input
			className="w-full h-10 px-4
			mb-4
			rounded-lg
			bg-neutral-800
			text-white
			placeholder-gray-400
			outline-none
			focus:ring-2
			focus:ring-red-500"
			name="passwordConfirm"
			type="password"
			placeholder="비밀번호 확인"
			value={values["passwordConfirm"]}
			onChange={(e)=> setField("passwordConfirm", e.target.value)}
		/>
	)
}

const JoinSubmit = ({name, type, onClick}) =>{
	return(
		<button type={type} onClick={onClick} className="rounded-lg text-[1em] w-30 h-10 font-semibold text-white bg-red-500 cursor-pointer hover:bg-red-700">{name}</button>
	)
}



const JoinPasswordError = ({ name }) => {
  const { errors } = useContext(JoinContext);
  if (!errors[name]) return <p className="text-red-500 mt-1.25 text-[12px] h-[1.2em] self-start"></p>;
  return <p className="text-red-500 relative bottom-2 text-[12px] h-[1.2em] self-start">{errors[name]}</p>;
};


Join.Title = JoinTitle;
Join.Form = JoinForm;
Join.Input = JoinInput;
Join.Submit = JoinSubmit;
Join.PasswordError = JoinPasswordError;
Join.PasswordConfirm = PasswordConfirm;