import Calculator from "./components/Calculator";

export default function App() {
  return (
    <div
      className='flex flex-col w-full h-screen bg-gray-100'
    >
      <header
        className='bg-gray-100/50 h-40 flex items-center justify-center'
      >
        <h1 
          className='text-7xl font-bold text-center text-indigo-600'
        >
          Mathmatical Tools
        </h1>
      </header>

      <section
        className='flex-1 flex items-center justify-center'
      >
        <Calculator />
      </section>
    </div>
  )
}