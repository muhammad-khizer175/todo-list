
import TodoList from './components/TodoList'

const App = () => {
  return (
    <div className="w-full min-h-screen bg-linear-to-r from-secondary to-primary flex items-center justify-center">
      <TodoList />
    </div>
  )
}

export default App

// background-image: linear-gradient(to right, #43e97b 0%, #38f9d7 100%);