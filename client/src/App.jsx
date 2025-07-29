import  SignInSvg from "./assets/Login.svg"
function App() {
  return (
    <>
     <div className="h-screen w-full flex">
      <div className="w-[40%] bg-[#2750D3] flex justify-center items-center">
      <img src={SignInSvg} className="h-72" />
      </div>
      <div className="w- [60%]">
        <h1 className="text-right text-base font-bold flex justify-center items-center">Login</h1>

      </div>

    </div>


    </>
  );
}
export default App;



